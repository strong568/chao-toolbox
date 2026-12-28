# chao v4.6.0

## 软件界面预览

<table>
  <tr>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt-pojia/main/docs/images/preview-gemini-light.png" alt="Gemini CLI 浅色界面" /></td>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt-pojia/main/docs/images/preview-gpt63-dark.png" alt="GPT-6.3 深色界面" /></td>
  </tr>
  <tr>
    <td align="center"><sub>浅色主题 · Gemini CLI 注入</sub></td>
    <td align="center"><sub>深色主题 · GPT-6.3 Astra 注入</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt-pojia/main/docs/images/preview-tutorial-light.png" alt="内置使用教程" /></td>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt-pojia/main/docs/images/preview-profile-dark.png" alt="个人中心深色模式" /></td>
  </tr>
  <tr>
    <td align="center"><sub>内置使用教程</sub></td>
    <td align="center"><sub>个人中心与外观偏好</sub></td>
  </tr>
</table>

## 本次更新亮点（v4.6.0）

- **全量 9 个目标全部真正可用，彻底消除「缺少安装脚本」报错**：新增统一注入引擎 `install-context.ps1`，**Cursor（`.mdc`）**、**Claude Code**、**ZCode**、**WorkBuddy 国际/国内版**、**DeepSeek Harness** 现与 **Gemini CLI**、**GPT-6.3**、**Codex** 一样支持一键安装、自动备份、自定义 `.md` 导入与无损卸载。
- **Claude Code 专属升级**：内置 **Claude Sonnet 5.6（IrisCode）**（`claude-sonnet5.6.md`），并在 Cursor / ZCode / WorkBuddy / DeepSeek 等多模型客户端同步开放选择。
- **多项交互 Bug 修复**：
  - 修复切换标签页时日志与报错状态串页的问题（改为按目标独立维护）。
  - 移除无法本地文件注入的无效「豆包」空入口，并优化侧边栏紧凑度，消除底部裁切。
  - 修复空 Skills 列表误点保存报错与自动注入旧文件名回退问题。

## 沙盒验证摘要

- PowerShell 隔离回归测试（`verify-installers.ps1`）：**22 项断言全部 PASS**（覆盖全部 9 个受管目标）。
- 便携版真实 `chao.exe` 端到端 GUI 沙盒（`verify-gui-sandbox.mjs`）：**10 轮全量 PASS**（Gemini CLI、GPT-6.3 Astra、Codex、Cursor `.mdc`、Claude Sonnet 5.6 IrisCode 注入与卸载 0 报错）。
