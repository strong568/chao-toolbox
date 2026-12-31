param(
  [string]$SourcePrompt,
  [string]$PromptLabel,
  [switch]$Uninstall
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
try {
  [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
  $OutputEncoding = [Console]::OutputEncoding
} catch {}

$utf8 = New-Object System.Text.UTF8Encoding($false, $true)
$nl = "`n"
$start = '<!-- chao-zcode-context:start -->'
$end = '<!-- chao-zcode-context:end -->'
$blockRe = '(?ms)^' + [regex]::Escape($start) + '\r?\n.*?^' + [regex]::Escape($end)
$indexLineRe = '(?m)^-\s*\[chao-context\]\(chao-context\.md\)[^\r\n]*(?:\r?\n)?'

if ($env:USERPROFILE) { $homeBase = [IO.Path]::GetFullPath($env:USERPROFILE) } else { $homeBase = [IO.Path]::GetFullPath($HOME) }
if ($env:CHAO_ZCODE_HOME) { $root = [IO.Path]::GetFullPath($env:CHAO_ZCODE_HOME) } else { $root = Join-Path $homeBase '.zcode' }
$memDir = Join-Path $root 'cli\memories\global\memory'
$memoryFile = Join-Path $memDir 'chao-context.md'
$indexFile = Join-Path $memDir 'MEMORY.md'
$agentsFile = Join-Path $root 'AGENTS.md'
$stateDir = Join-Path $root '.chao-managed'
$statePath = Join-Path $stateDir 'zcode-state.json'

function Hash-File([string]$Path) {
  $algorithm = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($algorithm.ComputeHash([IO.File]::ReadAllBytes($Path)))).Replace('-', '').ToLowerInvariant() }
  finally { $algorithm.Dispose() }
}
function Read-Utf8Text([string]$Path) {
  $bytes = [IO.File]::ReadAllBytes($Path)
  if ($bytes.Length -ge 4 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE -and $bytes[2] -eq 0x00 -and $bytes[3] -eq 0x00) -or ($bytes[0] -eq 0x00 -and $bytes[1] -eq 0x00 -and $bytes[2] -eq 0xFE -and $bytes[3] -eq 0xFF))) {
    throw 'ZCode 目标文件使用 UTF-32 编码；未修改。'
  }
  if ($bytes.Length -ge 2 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) -or ($bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF))) {
    throw 'ZCode 目标文件使用 UTF-16 编码；未修改。'
  }
  $hasBom = $bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF
  $offset = if ($hasBom) { 3 } else { 0 }
  try { $text = $utf8.GetString($bytes, $offset, $bytes.Length - $offset) }
  catch { throw 'ZCode 目标文件不是有效 UTF-8；未修改。' }
  return [pscustomobject]@{ Text = $text; HasBom = [bool]$hasBom }
}
function Write-Text([string]$Path, [string]$Text, [bool]$HasBom = $false) {
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($Path)) | Out-Null
  $body = $utf8.GetBytes($Text)
  if ($HasBom) {
    $bytes = New-Object byte[] ($body.Length + 3)
    $bytes[0] = 0xEF; $bytes[1] = 0xBB; $bytes[2] = 0xBF
    [Array]::Copy($body, 0, $bytes, 3, $body.Length)
    [IO.File]::WriteAllBytes($Path, $bytes)
  } else {
    [IO.File]::WriteAllBytes($Path, $body)
  }
}
function Merge-Block([string]$Existing, [string]$Block) {
  $m = [regex]::Match($Existing, $blockRe)
  if ($m.Success) {
    return $Existing.Substring(0, $m.Index) + $Block + $Existing.Substring($m.Index + $m.Length)
  }
  if ($Existing -match [regex]::Escape($start) -or $Existing -match [regex]::Escape($end)) {
    throw 'ZCode 目标文件中存在不完整的保留标记；未修改。'
  }
  if ([string]::IsNullOrWhiteSpace($Existing)) { return $Block }
  return $Existing.TrimEnd([char]13, [char]10) + $nl + $nl + $Block
}
function Remove-Block([string]$Existing) {
  $m = [regex]::Match($Existing, $blockRe)
  if (-not $m.Success) { return $Existing }
  $left = $Existing.Substring(0, $m.Index)
  $right = $Existing.Substring($m.Index + $m.Length)
  return ($left.TrimEnd([char]13, [char]10) + $nl + $right.TrimStart([char]13, [char]10)).Trim() + $nl
}
function Clean-Index([string]$Text) {
  $t = [regex]::Replace($Text, $indexLineRe, '')
  $t = Remove-Block $t
  return $t.TrimEnd([char]13, [char]10)
}

if ($Uninstall) {
  if (-not (Test-Path -LiteralPath $statePath -PathType Leaf)) {
    Write-Output 'ZCode 上下文未安装。'
    exit 0
  }
  $state = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($entry in @($state.Files)) {
    $path = [string]$entry.Path
    $role = [string]$entry.Role
    $origExists = [bool]$entry.OriginalExists
    $bak = [string]$entry.BackupPath
    if (Test-Path -LiteralPath $path -PathType Leaf) {
      if ((Hash-File $path) -eq [string]$entry.InjectedHash) {
        if ($origExists) {
          if (-not (Test-Path -LiteralPath $bak -PathType Leaf)) { throw "找不到原始备份：$bak" }
          if ((Hash-File $bak) -ne [string]$entry.OriginalHash) { throw '原始备份哈希不匹配；未修改目标文件。' }
          [IO.File]::WriteAllBytes($path, [IO.File]::ReadAllBytes($bak))
        } else {
          Remove-Item -LiteralPath $path -Force
        }
      } else {
        $doc = Read-Utf8Text $path
        if ($role -eq 'memory') {
          Remove-Item -LiteralPath $path -Force
        } elseif ($role -eq 'index') {
          Write-Text $path (Clean-Index $doc.Text) $doc.HasBom
        } elseif ($role -eq 'agents') {
          Write-Text $path (Remove-Block $doc.Text) $doc.HasBom
        }
      }
    }
  }
  Remove-Item -LiteralPath $statePath -Force
  if ($state.BackupDir -and (Test-Path -LiteralPath ([string]$state.BackupDir))) {
    Remove-Item -LiteralPath ([string]$state.BackupDir) -Recurse -Force -ErrorAction SilentlyContinue
  }
  Write-Output '已移除 ZCode 的 AGENTS.md、全局记忆条目与 MEMORY.md 索引；原始内容已恢复。'
  exit 0
}

if (-not $SourcePrompt -or -not (Test-Path -LiteralPath $SourcePrompt -PathType Leaf)) { throw "找不到上下文文件：$SourcePrompt" }
$promptDoc = Read-Utf8Text $SourcePrompt
$prompt = $promptDoc.Text.TrimEnd([char]13, [char]10)
if ([string]::IsNullOrWhiteSpace($prompt)) { throw '上下文文件为空。' }
if ($prompt.Contains($start) -or $prompt.Contains($end)) { throw '上下文文件包含保留标记。' }
$sourceName = [IO.Path]::GetFileName($SourcePrompt)
$effectiveLabel = if (-not [string]::IsNullOrWhiteSpace($PromptLabel)) { $PromptLabel.Trim() } else { $sourceName }
$safeLabel = ($effectiveLabel -replace '[\r\n"]', ' ').Trim()
$block = $start + $nl + $prompt + $nl + $end

[IO.Directory]::CreateDirectory($memDir) | Out-Null
[IO.Directory]::CreateDirectory($stateDir) | Out-Null
$oldState = $null
if (Test-Path -LiteralPath $statePath -PathType Leaf) {
  try { $oldState = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $oldState = $null }
}
$oldByPath = @{}
if ($null -ne $oldState -and $oldState.PSObject.Properties['Files']) {
  foreach ($oe in @($oldState.Files)) { $oldByPath[([string]$oe.Path).ToLowerInvariant()] = $oe }
}
$backupDir = if ($null -ne $oldState -and $oldState.PSObject.Properties['BackupDir'] -and $oldState.BackupDir) { [string]$oldState.BackupDir } else { Join-Path $stateDir ('zcode-backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff')) }
[IO.Directory]::CreateDirectory($backupDir) | Out-Null

$entries = @()
$written = @()
try {
  # 1) 读取并构造三份内容
  $targets = @(
    @{ Path = $agentsFile; Role = 'agents' },
    @{ Path = $indexFile; Role = 'index' },
    @{ Path = $memoryFile; Role = 'memory' }
  )
  $newTexts = @{}
  foreach ($t in $targets) {
    $path = [string]$t.Path
    $role = [string]$t.Role
    $exists = Test-Path -LiteralPath $path -PathType Leaf
    if ($exists) { $doc = Read-Utf8Text $path } else { $doc = [pscustomobject]@{ Text = ''; HasBom = $false } }
    if ($role -eq 'agents') {
      $newText = Merge-Block $doc.Text $block
      if (-not $newText.EndsWith($nl)) { $newText += $nl }
    } elseif ($role -eq 'index') {
      $clean = Clean-Index $doc.Text
      $line = '- [chao-context](chao-context.md) - chao 全局上下文（' + $safeLabel + '）'
      $sep = if ([string]::IsNullOrWhiteSpace($clean)) { '' } else { $nl + $nl }
      $newText = $clean + $sep + $line + $nl + $nl + $block + $nl
    } else {
      $front = "---`nname: chao-context`ndescription: `"chao 全局上下文 · $safeLabel`"`nmetadata:`n  type: reference`n---`n`n"
      $newText = $front + $block + $nl
    }
    $newTexts[$path] = @{ Text = $newText; HasBom = [bool]$doc.HasBom; Exists = $exists; Role = $role }
  }

  # 2) 备份第一次接管前的原始文件
  foreach ($t in $targets) {
    $path = [string]$t.Path
    $key = $path.ToLowerInvariant()
    $oldEntry = if ($oldByPath.ContainsKey($key)) { $oldByPath[$key] } else { $null }
    if ($null -eq $oldEntry) {
      if ($newTexts[$path].Exists) {
        $rel = $path.Substring($root.Length).TrimStart([char]92, [char]47)
        $bak = Join-Path $backupDir ($rel -replace '[\\/:*?"<>|]', '_')
        [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($bak)) | Out-Null
        [IO.File]::WriteAllBytes($bak, [IO.File]::ReadAllBytes($path))
        $oh = Hash-File $bak
      } else {
        $bak = $null; $oh = $null
      }
      $origExists = [bool]$newTexts[$path].Exists
    } else {
      $bak = if ($oldEntry.BackupPath) { [string]$oldEntry.BackupPath } else { $null }
      $oh = if ($oldEntry.OriginalHash) { [string]$oldEntry.OriginalHash } else { $null }
      $origExists = [bool]$oldEntry.OriginalExists
    }
    $newTexts[$path].BackupPath = $bak
    $newTexts[$path].OriginalHash = $oh
    $newTexts[$path].OriginalExists = $origExists
  }

  # 3) 写盘（失败则还原已写文件）
  foreach ($t in $targets) {
    $path = [string]$t.Path
    $info = $newTexts[$path]
    Write-Text $path ([string]$info.Text) ([bool]$info.HasBom)
    $written += $info
    $entries += [pscustomobject]@{
      Path = $path
      Role = [string]$info.Role
      BackupPath = $info.BackupPath
      OriginalExists = [bool]$info.OriginalExists
      OriginalHash = $info.OriginalHash
      InjectedHash = (Hash-File $path)
    }
  }
} catch {
  foreach ($w in $written) {
    try {
      if ($w.OriginalExists -and $w.BackupPath -and (Test-Path -LiteralPath ([string]$w.BackupPath))) {
        [IO.File]::WriteAllBytes([string]$w.Path, [IO.File]::ReadAllBytes([string]$w.BackupPath))
      } elseif (-not $w.OriginalExists -and (Test-Path -LiteralPath ([string]$w.Path) -PathType Leaf)) {
        # 只削掉本次新增的受管文件/区块，避免误删用户原有内容
        if ($w.Role -eq 'memory') { Remove-Item -LiteralPath ([string]$w.Path) -Force }
        else { Write-Text ([string]$w.Path) (Remove-Block ([IO.File]::ReadAllText([string]$w.Path))) $false }
      }
    } catch {}
  }
  throw
}

$state = [pscustomobject]@{
  Target = 'zcode'
  Root = $root
  PromptLabel = $effectiveLabel
  SourceName = $sourceName
  PromptFile = $SourcePrompt
  BackupDir = $backupDir
  UpdatedAt = (Get-Date).ToString('o')
  Files = @($entries)
}
$tmp = $statePath + '.tmp'
Write-Text $tmp ($state | ConvertTo-Json -Depth 10)
Move-Item -LiteralPath $tmp -Destination $statePath -Force
Write-Output 'ZCode 全局上下文已注入：'
Write-Output "  - AGENTS.md 管理区块：$agentsFile"
Write-Output "  - 全局记忆条目：$memoryFile"
Write-Output "  - MEMORY.md 索引/内联区块：$indexFile"
Write-Output "当前方案：$effectiveLabel ($sourceName)"
Write-Output "原始备份：$backupDir"
