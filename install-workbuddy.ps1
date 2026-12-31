param(
  [ValidateSet('workbuddy', 'workbuddy-cn')]
  [string]$Target = 'workbuddy',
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
$start = '<!-- chao-workbuddy-context:start -->'
$end = '<!-- chao-workbuddy-context:end -->'
$blockRe = '(?ms)^' + [regex]::Escape($start) + '\r?\n.*?^' + [regex]::Escape($end)
$rawRe = '(?s)<!--\s*RAW_JSON_START\s*(.*?)\s*RAW_JSON_END\s*-->'

if ($env:USERPROFILE) { $homeBase = [IO.Path]::GetFullPath($env:USERPROFILE) } else { $homeBase = [IO.Path]::GetFullPath($HOME) }
if ($Target -eq 'workbuddy') {
  $display = 'WorkBuddy 国际版'
  if ($env:CHAO_WORKBUDDY_HOME) { $root = [IO.Path]::GetFullPath($env:CHAO_WORKBUDDY_HOME) } else { $root = Join-Path $homeBase '.workbuddy-ai' }
  $stateName = 'workbuddy-state.json'
} else {
  $display = 'WorkBuddy 国内版'
  if ($env:CHAO_WORKBUDDY_CN_HOME) { $root = [IO.Path]::GetFullPath($env:CHAO_WORKBUDDY_CN_HOME) } else { $root = Join-Path $homeBase '.workbuddy' }
  $stateName = 'workbuddy-cn-state.json'
}
$memoryDir = Join-Path $root 'memory'
$stateDir = Join-Path $root '.chao-managed'
$statePath = Join-Path $stateDir $stateName

function Hash-File([string]$Path) {
  $algorithm = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($algorithm.ComputeHash([IO.File]::ReadAllBytes($Path)))).Replace('-', '').ToLowerInvariant() }
  finally { $algorithm.Dispose() }
}
function Hash-Text([string]$Text) {
  $algorithm = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($algorithm.ComputeHash($utf8.GetBytes($Text)))).Replace('-', '').ToLowerInvariant() }
  finally { $algorithm.Dispose() }
}
function Read-Utf8Text([string]$Path) {
  $bytes = [IO.File]::ReadAllBytes($Path)
  if ($bytes.Length -ge 4 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE -and $bytes[2] -eq 0x00 -and $bytes[3] -eq 0x00) -or ($bytes[0] -eq 0x00 -and $bytes[1] -eq 0x00 -and $bytes[2] -eq 0xFE -and $bytes[3] -eq 0xFF))) {
    throw "$display 记忆文件使用 UTF-32 编码；未修改。"
  }
  if ($bytes.Length -ge 2 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) -or ($bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF))) {
    throw "$display 记忆文件使用 UTF-16 编码；未修改。"
  }
  $hasBom = $bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF
  $offset = if ($hasBom) { 3 } else { 0 }
  try { $text = $utf8.GetString($bytes, $offset, $bytes.Length - $offset) }
  catch { throw "$display 记忆文件不是有效 UTF-8；未修改。" }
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
function Get-MemoryFiles {
  if (-not (Test-Path -LiteralPath $memoryDir -PathType Container)) { return @() }
  $all = @(Get-ChildItem -LiteralPath $memoryDir -Recurse -File -ErrorAction SilentlyContinue | Where-Object {
    $_.Name -match '_memory\.md$' -and $_.Name -notmatch '\.bak|\.tmp'
  })
  return $all
}
function Merge-Block([string]$Existing, [string]$Block) {
  $m = [regex]::Match($Existing, $blockRe)
  if ($m.Success) {
    return $Existing.Substring(0, $m.Index) + $Block + $Existing.Substring($m.Index + $m.Length)
  }
  if ($Existing -match [regex]::Escape($start) -or $Existing -match [regex]::Escape($end)) {
    throw "$display 记忆块中存在不完整的保留标记；未修改。"
  }
  if ([string]::IsNullOrWhiteSpace($Existing)) { return $Block }
  return $Existing.TrimEnd([char]13, [char]10) + $nl + $nl + $Block
}
function Remove-Block([string]$Existing) {
  $m = [regex]::Match($Existing, $blockRe)
  if (-not $m.Success) { return $Existing }
  $left = $Existing.Substring(0, $m.Index)
  $right = $Existing.Substring($m.Index + $m.Length)
  return ($left.TrimEnd([char]13, [char]10) + $nl + $right.TrimStart([char]13, [char]10)).Trim()
}
function Read-Profile([string]$Text) {
  $m = [regex]::Match($Text, $rawRe)
  if (-not $m.Success) { return $null }
  try { return ($m.Groups[1].Value | ConvertFrom-Json) } catch { throw "$display 记忆文件 RAW_JSON 无法解析；未修改。" }
}
function Has-Prop($Obj, [string]$Name) {
  return ($null -ne $Obj -and $null -ne $Obj.PSObject.Properties[$Name])
}
function Build-MemoryDocument([string]$Text, [string]$Block, [bool]$Remove = $false, [string]$UidHint = '') {
  $rawMatch = [regex]::Match($Text, $rawRe)
  $now = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ss.fffZ')
  $profile = Read-Profile $Text
  if ($null -ne $profile) {
    $uid = if ((Has-Prop $profile 'uid') -and $profile.uid) { [string]$profile.uid } else { '' }
    $ver = if ((Has-Prop $profile 'version') -and $null -ne $profile.version) { $profile.version } else { 0 }
    $oldBlock = if (Has-Prop $profile 'memoryBlock') { [string]$profile.memoryBlock } else { '' }
    if ([string]::IsNullOrWhiteSpace($uid)) { throw "$display 记忆档案缺少 uid；未修改。" }
    $newBlock = if ($Remove) { Remove-Block $oldBlock } else { Merge-Block $oldBlock $Block }
    $profile | Add-Member -NotePropertyName 'memoryBlock' -NotePropertyValue $newBlock -Force
    $profile | Add-Member -NotePropertyName 'updatedAt' -NotePropertyValue $now -Force
    $profile | Add-Member -NotePropertyName 'version' -NotePropertyValue $ver -Force
    $json = $profile | ConvertTo-Json -Depth 30
  } else {
    if ($Remove) {
      $m = [regex]::Match($Text, $blockRe)
      if ($m.Success) { return ($Text.Substring(0, $m.Index) + $Text.Substring($m.Index + $m.Length)).TrimEnd() + $nl }
      return $Text
    }
    # 旧格式没有 RAW_JSON：保留 Markdown 里的用户记忆，再生成带 memoryBlock 的新档案。
    $oldBlock = ''
    $mm = [regex]::Match($Text, '(?s)## Memory Block\r?\n\r?\n(.*?)(?:\r?\n\r?\n---|\z)')
    if ($mm.Success) { $oldBlock = $mm.Groups[1].Value.Trim() }
    $newBlock = Merge-Block $oldBlock $Block
    $ver = 0
    $profile = [pscustomobject][ordered]@{
      uid = $UidHint
      memoryBlock = $newBlock
      updatedAt = $now
      version = 0
    }
    $json = $profile | ConvertTo-Json -Depth 30
  }
  return @"
# User Memory Profile
> Last updated: $now
> Version: $ver

## Memory Block

$newBlock

---

<!-- RAW_JSON_START
$json
RAW_JSON_END -->
"@ + $nl
}

if ($Uninstall) {
  if (-not (Test-Path -LiteralPath $statePath -PathType Leaf)) {
    Write-Output "$display 上下文未安装。"
    exit 0
  }
  $state = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($entry in @($state.Files)) {
    $path = [string]$entry.Path
    if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { continue }
    $cur = Hash-File $path
    if ($cur -eq [string]$entry.InjectedHash -and $entry.OriginalExists) {
      if (-not (Test-Path -LiteralPath ([string]$entry.BackupPath) -PathType Leaf)) { throw "找不到原始备份：$($entry.BackupPath)" }
      if ((Hash-File ([string]$entry.BackupPath)) -ne [string]$entry.OriginalHash) { throw '原始备份哈希不匹配；未修改目标文件。' }
      [IO.File]::WriteAllBytes($path, [IO.File]::ReadAllBytes([string]$entry.BackupPath))
    } elseif ($cur -eq [string]$entry.InjectedHash -and -not $entry.OriginalExists) {
      Remove-Item -LiteralPath $path -Force
    } else {
      # 客户端在你之后又写过这个记忆档案：只摘掉 chao 的区块，保留新增内容。
      $doc = Read-Utf8Text $path
      $newText = Build-MemoryDocument $doc.Text '' $true
      if ($newText -ne $doc.Text) { Write-Text $path $newText $doc.HasBom }
    }
  }
  Remove-Item -LiteralPath $statePath -Force
  if ($state.BackupDir -and (Test-Path -LiteralPath ([string]$state.BackupDir))) {
    Remove-Item -LiteralPath ([string]$state.BackupDir) -Recurse -Force -ErrorAction SilentlyContinue
  }
  Write-Output "已移除 chao $display 记忆注入；原始记忆已恢复。"
  exit 0
}

if (-not $SourcePrompt -or -not (Test-Path -LiteralPath $SourcePrompt -PathType Leaf)) { throw "找不到上下文文件：$SourcePrompt" }
$promptDoc = Read-Utf8Text $SourcePrompt
$prompt = $promptDoc.Text.TrimEnd([char]13, [char]10)
if ([string]::IsNullOrWhiteSpace($prompt)) { throw '上下文文件为空。' }
if ($prompt.Contains($start) -or $prompt.Contains($end)) { throw '上下文文件包含保留标记。' }
$sourceName = [IO.Path]::GetFileName($SourcePrompt)
$effectiveLabel = if (-not [string]::IsNullOrWhiteSpace($PromptLabel)) { $PromptLabel.Trim() } else { $sourceName }
$block = $start + $nl + $prompt + $nl + $end

$files = @(Get-MemoryFiles)
if ($files.Count -eq 0) {
  throw "未找到 $display 的记忆档案（$memoryDir\*_memory.md）。请先启动并登录 $display，让它生成一条记忆后再注入。"
}

[IO.Directory]::CreateDirectory($stateDir) | Out-Null
$oldState = $null
if (Test-Path -LiteralPath $statePath -PathType Leaf) {
  try { $oldState = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $oldState = $null }
}
$oldByPath = @{}
if ($null -ne $oldState -and $oldState.PSObject.Properties['Files']) {
  foreach ($oe in @($oldState.Files)) { $oldByPath[([string]$oe.Path).ToLowerInvariant()] = $oe }
}
$backupDir = if ($null -ne $oldState -and $oldState.PSObject.Properties['BackupDir'] -and $oldState.BackupDir) { [string]$oldState.BackupDir } else { Join-Path $stateDir ('workbuddy-backup-' + $Target + '-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff')) }
[IO.Directory]::CreateDirectory($backupDir) | Out-Null

$entries = @()
$written = @()
try {
  foreach ($file in $files) {
    $full = $file.FullName
    $key = $full.ToLowerInvariant()
    $doc = Read-Utf8Text $full
    $oldEntry = if ($oldByPath.ContainsKey($key)) { $oldByPath[$key] } else { $null }
    if ($null -eq $oldEntry) {
      $rel = $full.Substring($root.Length).TrimStart([char]92, [char]47)
      $bak = Join-Path $backupDir ($rel -replace '[\\/:*?"<>|]', '_')
      [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($bak)) | Out-Null
      [IO.File]::WriteAllBytes($bak, [IO.File]::ReadAllBytes($full))
      $oh = Hash-File $bak
      $origExists = $true
    } else {
      $bak = [string]$oldEntry.BackupPath
      $oh = [string]$oldEntry.OriginalHash
      $origExists = [bool]$oldEntry.OriginalExists
    }
    $uidHint = [IO.Path]::GetFileName($full) -replace '_memory\.md$', ''
    $newText = Build-MemoryDocument $doc.Text $block $false $uidHint
    Write-Text $full $newText $doc.HasBom
    $ih = Hash-File $full
    $entries += [pscustomobject]@{ Path = $full; BackupPath = $bak; OriginalExists = $origExists; OriginalHash = $oh; InjectedHash = $ih }
    $written += [pscustomobject]@{ Path = $full; BackupPath = $bak; OriginalExists = $origExists; OriginalHash = $oh }
  }
} catch {
  foreach ($w in $written) {
    try {
      if ($w.OriginalExists -and (Test-Path -LiteralPath $w.BackupPath)) { [IO.File]::WriteAllBytes($w.Path, [IO.File]::ReadAllBytes($w.BackupPath)) }
    } catch {}
  }
  throw
}

$state = [pscustomobject]@{
  Target = $Target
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
Write-Output "$display 全局记忆已注入：$($entries.Count) 个记忆档案（已同步 ## Memory Block 与 RAW_JSON memoryBlock）"
Write-Output "当前方案：$effectiveLabel ($sourceName)"
Write-Output "注入文件：$memoryDir\*_memory.md（含 platform\personal 等子目录）"
Write-Output "原始备份：$backupDir"
