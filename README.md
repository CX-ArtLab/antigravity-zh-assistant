<div align="center">
  <img src="src/Assets/assistant-icon.png" width="128" height="128" alt="Antigravity 中文助手 图标" />
  <h1>Antigravity 中文助手</h1>
  <p>面向 Windows / macOS (Apple Silicon) / Linux (实验性) 的 Google Antigravity 极简外挂式界面汉化伴侣</p>
  <p><strong>🎉 使命达成 · 停止维护归档（官方新版已原生内置中文界面）</strong></p>
</div>

> ### 👋 告别与停更说明（功成身退）
>
> **Google Antigravity 官方最新版本现已正式内置原生中文语言界面！**
>
> 回顾初心，在 Antigravity 早期仅提供纯英文界面时，为了让大家在不破坏官方安装包、数字签名与沙箱安全的前提下顺畅使用全中文环境，**Antigravity 中文助手**作为一款非侵入式外挂伴侣应运而生。如今官方已经原生支持中文界面，大家直接升级官方最新版并在设置中切换语言即可获得最完整、最稳定的原生中文体验，**不再需要安装或运行本助手了**。
>
> - **老用户清理提示**：如果您此前在助手中开启过 **“开机启动”** 或 **“无感启动”**，只需最后打开一次本助手，**取消勾选这两个选项**并退出，然后直接删除助手程序即可（外挂式方案零残留，您的 Antigravity 始终是 100% 完整的官方原版）。
>
> 至此，本项目的历史使命已圆满完成，即日起正式告一段落并停止后续更新（最终适配定格于 `v0.6.52` / Antigravity `2.42.0`），仓库代码将保留归档以供纪念与技术参考。感谢这段时间以来每一位使用、反馈与支持本项目的朋友，祝大家在 AI 创造之路上一切顺利，江湖再见！✨

---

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
5. 勾选界面中的 **“自动更新”** 与 **“开机启动”** 即可每 30 分钟低频检查新版助手与最新词典，并随系统启动；点击底部的 **“更新词典”** 可随时手动实时拉取最新词库（若检测到新版助手，底部也会显示一键升级入口）。
6. 勾选 **“无感启动”** 后，以后你像平时一样**直接点桌面或任务栏上的 Antigravity 官方图标**打开软件，界面就会自动变成中文，不用每次都先打开本助手点启动（取消勾选即恢复原状）。
7. 勾选 **“静默运行”** 后，会弹出友好提示并立即隐藏主窗口、不再占用下方任务栏，以后每次启动也在后台静默守护不打扰；**需要调整任何参数时，只需重新运行 `AntigravityZhAssistant.exe`（或点击右下角托盘图标）即可随时调出窗口**。

> **便携版程序**：本程序为单文件绿色免安装应用，移动整个解压文件夹即可移动助手，卸载时在助手内点击恢复原版后直接删除该文件夹即可。

### macOS 用户使用（Apple Silicon）

1. 从 [Releases](https://github.com/CX-ArtLab/antigravity-zh-assistant/releases/latest) 下载最新版本的 `AntigravityZhAssistant-macOS-apple-silicon.zip`。
2. 双击解压得到 `AntigravityZhAssistant-macOS-apple-silicon.app`，将其拖入 **“访达 (Finder) -> 应用程序 (/Applications)”** 中。
3. 打开助手，点击主卡片按钮（默认显示 **“尚未汉化”**）。助手会自动通过系统 `open` 携带 `--remote-debugging-port=0` 启动 Antigravity，并通过本地 DevTools 调试端口发现与验证注入汉化。
   - 若 Antigravity 此前已自行打开但未开启调试接口，保存好当前工作并退出 Antigravity 后，再通过助手启动或开启 **“无感启动”** 即可。关闭或退出助手不会关闭已经运行的 Antigravity。
4. 可按需勾选界面中的以下选项（点击底部 **“更新词典”** 可随时手动实时拉取最新词库与检查程序更新）：
   - **自动更新**：每 30 分钟低频检查最新云端词典与新版助手（后台静默运行时支持自动替换升级，窗口打开时显示 **“发现新版，点击一键升级”** 按钮）。
   - **开机启动**：随 macOS 登录自动在后台启动助手。
   - **无感启动**：开启后，以后你像平时一样**直接点官方 Antigravity 图标**打开软件，界面就会自动变成中文，不用每次都先从本助手里点启动（也不会打断原本已经在运行的窗口）。
   - **静默运行**：开启后隐藏主窗口与下方程序坞（Dock）图标，默认连顶部菜单栏也不占位置，全程零打扰；**需要调整任何参数时，重新打开一次本程序即可调出窗口**。
   - **显示顶部菜单栏图标**：按需勾选，开启后在屏幕顶部菜单栏保留一个小图标以便快捷操作。
     > 💡 **Dock 图标小贴士**：若你此前曾在 Dock 图标上右键开启过系统的 **“选项 -> 在程序坞中保留”**，macOS 系统会始终固定保留该快捷方式图标；取消勾选“在程序坞中保留”后，静默运行即可完全不在 Dock 中显示。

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
- **非侵入式运行时注入与真实性校验**：采用 CDP 本地通道进行界面元素翻译，严格验证脚本执行返回结果（拒绝“假生效”），不修改官方原程序文件与签名。
- **安全过滤与智能避让**：精准匹配系统与菜单文案，自动严格避让用户输入框、代码块、终端编辑区、对话消息、项目私有文件以及可编辑区域。
- **一键应用与一键还原**：内存状态即时切换，随时可一键无缝还原官方原版英文界面。
- **版本闸门与超前预警**：自动比对本机 Antigravity 版本与词典已适配版本；当官方升级超出已验证版本时，界面主动以琥珀色亮字提醒“超出已适配版本”，避免无感知漏翻。
- **实时累计待适配词条扫描器**：运行时自动捕获弹窗、悬停提示与菜单中未覆盖的新增英文词条，输出到用户配置目录下的 `待适配词条.json`，便于快速补齐与社区贡献。
- **主程序与词典双通道更新**：支持一键升级主程序，同时支持独立云端词典热更新（常规词条补充无需重下客户端）。

---

## 兼容性与运行环境

| 平台 | 操作系统支持 | 适用芯片 / 架构 | 已验证 Antigravity 版本 |
| :--- | :--- | :--- | :--- |
| **Windows** | Windows 10 / 11（64 位） | x64 / ARM64 (兼容层) | 已测试适配至 **`2.42.0`**（更高版本自动预警，支持词典热更新） |
| **macOS** | macOS 12 Monterey 及更高 | Apple Silicon (M1/M2/M3/M4) | 已测试适配至 **`2.42.0`**（更高版本自动预警，支持词典热更新） |
| **Linux（实验性）** | 主流桌面发行版（Ubuntu / Debian / Fedora / Arch 等） | x86_64 / ARM64（Python 3.8+） | 已测试适配至 **`2.42.0`**（更高版本自动预警，支持词典热更新） |

---

## 本地编译与发版前自检

在打包或发版前，可运行零依赖校验脚本一次性检查 JS/Python 语法、JSON 格式与排序、`macOS/Resources/` 哈希同步及全平台版本号一致性：

```bash
python scripts/verify.py
```

### Windows 版本编译

在 Windows PowerShell 中运行：

```powershell
.\build.ps1
```

生成的单文件便携程序位于 `dist/AntigravityZhAssistant.exe`。项目使用 Windows 自带的 .NET Framework C# 编译器（`csc.exe`），无需安装额外开发环境。

### macOS 版本编译

在 macOS 终端中运行：

```bash
bash macOS/build-macos.sh
```

脚本会自动使用 Swift Package Manager（`swift build`）编译原生 Apple Silicon 可执行文件，组装 `.app` 应用程序包并生成 `dist/AntigravityZhAssistant-macOS-apple-silicon.zip`。

---

## 词典包与更新说明

- 翻译词典源文件位于 [`translation/`](translation/)：
  - `translation-pack.json`：打包的完整词典集合（包含前端界面、弹窗、设置与快捷键词条）。
  - `manifest.json`：词典版本控制、已验证适配的官方 Antigravity 版本（`adaptedAntigravityVersion`）与云端更新元数据。
- 发布版会直接把构建时的完整词典内嵌打包进应用，完全离线即可使用。
- 每次 Release 会在顶部标明更新类型：
  - **💡 词典更新（在线生效，无需下载）**：仅新增或修正词条，已安装主程序的用户开启 **“自动更新”** 或点击界面底部的 **“更新词典”** 即可直接生效，无需重新下载主程序。
  - **⚠️ 主程序更新（需升级客户端）**：包含主程序或动态脚本逻辑改动，可通过界面内的一键升级按钮或前往 Releases 下载新版替换。
- **已知范围限制**：由于本程序采用免改官方安装包的纯内存网页 DOM 注入方案，**操作系统原生菜单**（例如聊天列表中的黑色系统右键菜单、macOS 顶部系统菜单栏）不经过网页 DOM，暂无法汉化。

---

## 隐私与免责声明

1. **隐私安全**：助手仅处理 Antigravity 的系统界面文本与菜单配置，绝不读取、修改或上传您的对话记录、提示词、代码片段或项目私有文件。扫描出的待适配词条仅保存在本机。
2. **非官方声明**：本项目不是 Google 或 Antigravity 官方产品，与 Google LLC 不存在任何隶属、赞助或授权关系。“Google”、“Antigravity”及相关商标和品牌资源均归其各自权利人所有。
3. **开源许可**：本项目基于 MIT 许可证开源，仅供学习、交流与界面便利使用。
