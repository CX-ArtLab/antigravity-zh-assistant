<div align="center">
  <img src="src/Assets/assistant-icon.png" width="128" height="128" alt="Antigravity 中文助手 图标" />
  <h1>Antigravity 中文助手</h1>
  <p>面向 Windows / macOS (Apple Silicon) / Linux (实验性) 的 Google Antigravity 极简外挂式界面汉化伴侣</p>
</div>

**Antigravity 中文助手**（`AntigravityZhAssistant`）是一个专为 Google Antigravity 桌面环境打造的非官方外挂式汉化伴侣程序。它通过 Chromium 本地调试接口（CDP）实现运行时界面汉化，**完全不修改 Antigravity 官方安装包、二进制文件与数字签名**，不破坏智能体执行与工作区沙箱功能，支持一键应用全中文界面，并随时可一键无损还原官方原版英文。

## 为什么选择外挂式方案？

- **非侵入、风险最小**：区别于直接修改或覆盖 Antigravity 安装目录内文件（如替换 `resources/app` 或修补核心脚本）的侵入式汉化补丁，本助手采用纯外挂的纯内存运行时 DOM 注入机制，**不改动官方程序目录中的任何文件、校验和或数字签名**，也不会因官方升级导致文件冲突损坏。
- **随时可弃、零残留**：只要退出助手、点击一键还原，或直接删除助手程序，你的 Antigravity 仍然是 100% 完整的官方原版，不留任何文件修改痕迹。

---

## 客户端下载与使用

### Windows 用户使用

1. 从 [Releases](https://github.com/CX-ArtLab/antigravity-zh-assistant/releases/latest) 下载最新版本的 `AntigravityZhAssistant-windows.zip`。
2. 将 ZIP 解压到任意文件夹。无需安装开发环境，也不需要将 EXE 放入 Antigravity 安装目录。
3. 运行解压后的 `AntigravityZhAssistant.exe`，点击主卡片按钮（默认显示 **“尚未汉化”**），助手会自动以开启本地调试接口（`--remote-debugging-port=0`）的方式启动 Antigravity 并完成汉化。
   - 若你此前已自行打开了 Antigravity（`2.33.0+` 默认不开启调试接口），点击主按钮后会提示是否由助手重启 Antigravity 以开启调试接口并应用汉化。
4. 汉化成功后按钮会变为 **“✓ 汉化已生效”**（再次点击可一键恢复原版英文）。
5. 勾选界面中的 **“自动更新”** 与 **“开机启动”** 即可后台同步最新词典并随系统启动；点击底部的 **“更新词典”** 可随时手动在线拉取最新词库。
6. 勾选 **“无感启动”** 后，助手会自动托管桌面、开始菜单与任务栏中的 Antigravity 快捷方式参数（自动追加 `--remote-debugging-port=0`）；以后直接点击官方 Antigravity 图标即可自动汉化，取消勾选时自动还原快捷方式参数。

> **便携版程序**：本程序为单文件绿色免安装应用，移动整个解压文件夹即可移动助手，卸载时在助手内点击恢复原版后直接删除该文件夹即可。

### macOS 用户使用（Apple Silicon）

1. 从 [Releases](https://github.com/CX-ArtLab/antigravity-zh-assistant/releases/latest) 下载最新版本的 `AntigravityZhAssistant-macOS-apple-silicon.zip`。
2. 双击解压得到 `AntigravityZhAssistant-macOS-apple-silicon.app`，将其拖入 **“访达 (Finder) -> 应用程序 (/Applications)”** 中。
3. 打开助手，点击主卡片按钮（默认显示 **“尚未汉化”**）。助手会自动通过系统 `open` 携带 `--remote-debugging-port=0` 启动 Antigravity，并通过本地 DevTools 调试端口自动发现与注入汉化。
   - 若 Antigravity 此前已自行打开但未开启调试接口，保存好当前工作并退出 Antigravity 后，再通过助手启动或开启 **“无感启动”** 即可。关闭或退出助手不会强制关闭已经运行的 Antigravity。
4. 如需同步最新词典、开机自启、冷启动接力或后台静默驻留，可按需勾选界面中的以下选项（点击底部 **“更新词典”** 可随时手动在线更新词库）：
   - **自动更新**：自动同步词典并检测 Antigravity 新版本。
   - **开机启动**：随 macOS 登录自动启动助手。
   - **无感启动**：若你在 Antigravity 启动后 12 秒内通过官方图标冷启动且未带调试接口，助手会自动接力重开并应用汉化（不会中断已运行超过 12 秒的活跃会话）。
   - **静默运行**：开启后隐藏下方程序坞（Dock）图标，启动或关闭主窗口时转为后台静默运行，仅在顶部菜单栏保留小图标；需要再次显示窗口时，**重新打开本程序**（在“应用程序”或 Spotlight 中再次点击）或点击**顶部菜单栏小图标 → 打开主窗口**即可呼出界面。配合 **“开机启动”** 与 **“无感启动”** 使用可实现全程无打扰后台汉化。

> **Gatekeeper 安全提示**：由于开源程序未购买 Apple 开发者企业签名证书，若首次打开弹出安全提示，可前往 **“系统设置 -> 隐私与安全性”** 点击 **“仍要打开”**；或在终端中执行：
> ```bash
> xattr -cr /Applications/AntigravityZhAssistant-macOS-apple-silicon.app
> ```

### Linux 用户使用（实验性支持）

1. 从 [Releases](https://github.com/CX-ArtLab/antigravity-zh-assistant/releases/latest) 下载 `AntigravityZhAssistant-linux.tar.gz` 并解压。
2. 基于系统自带 **Python 3（3.8+）标准库** 实现，零外部第三方依赖、免安装 GUI 运行库：
   - **直接运行**：进入解压目录执行 `python3 antigravity-zh.py` 即可拉起 Antigravity 并自动注入汉化（会自动检查在线词典更新并复用本地离线词库）。
   - **注册命令与桌面图标**：运行 `bash install.sh` 安装到用户目录并注册 `antigravity-zh` 命令及桌面应用入口。
3. 常用选项：
   - 指定 Antigravity 路径：`ANTIGRAVITY_BIN=/path/to/antigravity antigravity-zh` 或 `python3 antigravity-zh.py --bin /path/to/antigravity`
   - 一键还原当前所有页面为英文：`antigravity-zh --restore`
   - 完全卸载：运行 `bash install.sh` 后会输出一行 `rm -rf` 卸载清理命令，执行即可零残留移除。

> **实验性说明**：Linux 桌面发行版与安装路径（`.tar.gz` / Snap / 第三方包）差异较大，目前作为实验性支持提供，如遇到特定发行版路径识别或窗口问题，欢迎提交 Issue 反馈。

---

<div align="center">
  <img width="1611" height="750" alt="Antigravity 中文助手 界面预览" src="https://github.com/user-attachments/assets/2532c6a0-563b-480e-b211-bf62bf9a9336" />
</div>

---

## 当前功能特性

- **全平台极简支持**：提供 Windows 原生单文件客户端、macOS (Apple Silicon) 原生 SwiftUI 客户端，以及零依赖的 Linux（实验性）Python 启动器。
- **非侵入式运行时注入**：采用 CDP 本地安全通道进行界面元素翻译，不修改官方原程序文件与签名，保障智能体安全策略与运行沙箱完整无损。
- **安全过滤与智能避让**：精准匹配系统与菜单文案，自动严格避让用户输入框、代码块、终端编辑区、对话消息、项目私有文件以及可编辑区域。
- **一键应用与一键还原**：内存状态即时切换，随时可一键无缝还原官方原版英文界面。
- **全场景词典深度覆盖**：全面覆盖侧边栏、对话交互、模型选择、安全预设、额度限流、执行方式、快捷键气泡（Tooltip）及各类设置面板。
- **极简卡片与原生美学**：采用现代化微立体卡片视窗，结合高精度矢量抗锯齿绘制与 DPI 自适应防挤压方案，多尺度高分屏均清晰锐利。
- **智能版本检测与自动适配**：实时监测 Antigravity 进程与版本升级，检测到新版本后自动增量适配常见新词条。
- **待适配词条扫描器**：自动比对官方英文词条与现有汉化，未翻译的新增词条自动输出到用户配置目录下的 `待适配词条.json`，便于后续维护与社区贡献。
- **独立词典云端热更新**：支持在线热更新远程词典包，无需频繁重新下载助手客户端。

---

## 兼容性与运行环境

| 平台 | 操作系统支持 | 适用芯片 / 架构 | 软件版本要求 |
| :--- | :--- | :--- | :--- |
| **Windows** | Windows 10 / 11（64 位） | x64 / ARM64 (兼容层) | 官方 Google Antigravity 客户端 |
| **macOS** | macOS 12 Monterey 及更高 | Apple Silicon (M1/M2/M3/M4) | 官方 Google Antigravity for Mac |
| **Linux（实验性）** | 主流桌面发行版（Ubuntu / Debian / Fedora / Arch 等） | x86_64 / ARM64（Python 3.8+） | 官方 Google Antigravity for Linux |

---

## 本地编译构建

### Windows 版本编译

在 Windows PowerShell 中运行：

```powershell
.\build.ps1
```

生成的单文件便携程序位于 `dist/AntigravityZhAssistant.exe`（发布时的 `AntigravityZhAssistant-windows.zip` 由 GitHub Actions 工作流打包生成）。项目使用 Windows 自带的 .NET Framework C# 编译器（`csc.exe`），无需安装 Visual Studio、.NET SDK、Node.js 或 Python 等额外开发环境。

### macOS 版本编译

在 macOS 终端中运行：

```bash
bash macOS/build-macos.sh
```

脚本会自动使用 Swift Package Manager（`swift build`）编译原生 Apple Silicon 可执行文件，组装包含图标和内嵌资源的 `.app` 应用程序包，并生成便携分发文件 `dist/AntigravityZhAssistant-macOS-apple-silicon.zip`。

---

## 词典包与更新说明

- 翻译词典源文件位于 [`translation/`](translation/)：
  - `translation-pack.json`：打包的完整词典集合（包含前端界面、弹窗、设置与快捷键词条）。
  - `manifest.json`：词典版本控制、适配的官方 Antigravity 版本与云端更新元数据。
- 发布版会直接把构建时的完整词典内嵌打包进应用，完全离线即可使用。
- 每次 Release 会在顶部标明更新类型：
  - **💡 词典更新（在线生效，无需下载）**：仅新增或修正词条，已安装主程序的用户开启 **“自动更新”** 或点击界面底部的 **“更新词典”** 即可直接生效，无需重新下载主程序。
  - **⚠️ 主程序更新（需重新下载）**：包含主程序或动态脚本逻辑改动，请前往 Releases 下载新版替换本地程序。
- **已知范围限制**：由于本程序采用免改官方安装包的纯内存网页 DOM 注入方案，**操作系统原生菜单**（例如聊天列表中的黑色系统右键菜单、macOS 顶部系统菜单栏）不经过网页 DOM，暂无法汉化。

---

## 隐私与免责声明

1. **隐私安全**：助手仅处理 Antigravity 的系统界面文本与菜单配置，绝不读取、修改或上传您的对话记录、提示词、代码片段或项目私有文件。扫描出的待适配词条仅保存在本机。
2. **非官方声明**：本项目不是 Google 或 Antigravity 官方产品，与 Google LLC 不存在任何隶属、赞助或授权关系。“Google”、“Antigravity”及相关商标和品牌资源均归其各自权利人所有。
3. **开源许可**：本项目基于 MIT 许可证开源，仅供学习、交流与界面便利使用。
