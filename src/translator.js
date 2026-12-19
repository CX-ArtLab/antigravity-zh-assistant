(() => {
  const VERSION = "0.6.52";
  const DISABLED_KEY = "__antigravityZhAssistantDisabled";
  const AUTO_ADAPT = __AUTO_ADAPT__;
  const extraDictionary = Object.freeze(__EXTRA_TRANSLATIONS__);
  const PACK_SIGNATURE = JSON.stringify(extraDictionary);
  const previousAssistant = window.__antigravityZhAssistant;
  if (previousAssistant) {
    if (previousAssistant.version === VERSION && previousAssistant.packSignature === PACK_SIGNATURE && localStorage.getItem(DISABLED_KEY) !== "1") {
      window.__antigravityZhAssistant.scan(document);
      const count = typeof window.__antigravityZhAssistant.getTranslatedCount === "function"
        ? window.__antigravityZhAssistant.getTranslatedCount()
        : 1;
      return { ok: true, version: window.__antigravityZhAssistant.version, reused: true, translatedCount: count };
    }
    try { previousAssistant.observer.disconnect(); } catch (_) {}
  }

  // Exact-match, offline UI dictionary. Deliberately avoids translating
  // arbitrary prose so conversations, code and project content remain intact.
  const dictionary = Object.freeze({
    "File": "文件",
    "View": "视图",
    "Window": "窗口",
    "Help": "帮助",
    "New Conversation": "新建对话",
    "Conversation History": "对话历史",
    "Scheduled Tasks": "定时任务",
    "Automations": "自动化",
    "Projects": "项目",
    "Project": "项目",
    "CLI Project": "CLI 项目",
    "Infinite-Canvas": "无限画布",
    "Local": "本地",
    "Conversations": "对话",
    "Display Options": "显示选项",
    "Create New Project": "新建项目",
    "Create Project": "创建项目",
    "Project options": "项目选项",
    "New Conversation in Project": "在项目中新建对话",
    "No conversations yet": "暂无对话",
    "Overview": "概览",
    "Working": "处理中",
    "just now": "刚刚",
    "Empty message": "空白消息",
    "Sends after agent finishes working": "智能体处理完毕后发送",
    "Idle": "就绪",
    "Notice": "提示",
    "Leaving Soon": "即将下线",
    "Leaving soon": "即将下线",
    "Unread": "未读",
    "View Usage": "查看用量",
    "View usage": "查看用量",
    "Settings": "设置",
    "Open IDE": "打开 IDE",
    "Message input": "消息输入框",
    "Ask anything, @ to mention, / for actions": "输入问题，@ 添加引用，/ 选择操作",
    "Add context": "添加上下文",
    "Send message": "发送消息",
    "Select model": "选择模型",
    "Toggle Sidebar": "切换侧边栏",
    "Go Back": "后退",
    "Go Forward": "前进",
    "Notifications": "通知",
    "Loading Antigravity": "正在加载 Antigravity",
    "New Project": "新建项目",
    "Open Project": "打开项目",
    "Add Folder": "添加文件夹",
    "Add folders": "添加文件夹",
    "Remove Folder": "移除文件夹",
    "Choose Folder": "选择文件夹",
    "Choose a folder": "选择一个文件夹",
    "Select Folder": "选择文件夹",
    "Browse": "浏览",
    "Search": "搜索",
    "Search conversations": "搜索对话",
    "Search projects": "搜索项目",
    "General": "常规",
    "Account": "账号",
    "Accounts": "账号",
    "Models": "模型",
    "Model": "模型",
    "Appearance": "外观",
    "Theme": "主题",
    "System": "跟随系统",
    "Light": "浅色",
    "Dark": "深色",
    "Browser": "浏览器",
    "Extensions": "扩展",
    "Background Tasks": "后台任务",
    "Skills": "技能",
    "Prompts": "提示词",
    "MCP Servers": "MCP 服务器",
    "MCP Server": "MCP 服务器",
    "MCP Error": "MCP 错误",
    "View MCP settings": "查看 MCP 设置",
    "MCP Tools": "MCP 工具",
    "Configure external tools via Model Context Protocol.": "通过模型上下文协议配置外部工具。",
    "Advanced": "高级",
    "Advanced Settings": "高级设置",
    "About": "关于",
    "Privacy": "隐私",
    "Security": "安全",
    "Permissions": "权限",
    "Keyboard Shortcuts": "键盘快捷键",
    "Version": "版本",
    "Updates": "更新",
    "Check for Updates": "检查更新",
    "Up to date": "已是最新版本",
    "Save": "保存",
    "Save changes": "保存更改",
    "Cancel": "取消",
    "Close": "关闭",
    "Delete": "删除",
    "Remove": "移除",
    "Add": "添加",
    "Edit": "编辑",
    "Create": "创建",
    "Continue": "继续",
    "Confirm": "确认",
    "Done": "完成",
    "Back": "返回",
    "Next": "下一步",
    "Previous": "上一步",
    "Retry": "重试",
    "Refresh": "刷新",
    "Clear": "清除",
    "Copy": "复制",
    "Copied": "已复制",
    "Download": "下载",
    "Upload": "上传",
    "Import": "导入",
    "Export": "导出",
    "Enable": "启用",
    "Disable": "停用",
    "Enabled": "已启用",
    "Disabled": "已停用",
    "On": "开",
    "Off": "关",
    "Default": "默认",
    "Medium": "中等",
    "High": "高",
    "Low": "低",
    "Always Ask": "始终询问",
    "Request Review": "请求审查",
    "Recommended": "推荐",
    "Learn more": "了解更多",
    "Dismiss": "知道了",
    "More options": "更多选项",
    "Pin conversation": "置顶对话",
    "Unpin conversation": "取消置顶",
    "Archive conversation": "归档对话",
    "Unarchive conversation": "取消归档",
    "Rename": "重命名",
    "Open": "打开",
    "Open in IDE": "在 IDE 中打开",
    "Open in File Explorer": "在文件资源管理器中打开",
    "Show in File Explorer": "在文件资源管理器中显示",
    "New Task": "新建任务",
    "Create Task": "创建任务",
    "Task": "任务",
    "Tasks": "任务",
    "Schedule": "计划",
    "Run now": "立即运行",
    "Pause": "暂停",
    "Resume": "继续",
    "Stop": "停止",
    "Start": "开始",
    "Running": "运行中",
    "Completed": "已完成",
    "Failed": "失败",
    "Pending": "等待中",
    "In progress": "进行中",
    "New": "新建",
    "Recent": "最近",
    "All": "全部",
    "None": "无",
    "Name": "名称",
    "Description": "说明",
    "Status": "状态",
    "Type": "类型",
    "Date": "日期",
    "Time": "时间",
    "Today": "今天",
    "Yesterday": "昨天",
    "Show more": "显示更多",
    "Show less": "收起",
    "Show all": "显示全部",
    "See all": "查看全部",
    "Expand": "展开",
    "Collapse": "折叠",
    "Details": "详情",
    "Activity": "活动",
    "History": "历史记录",
    "Workspace": "工作区",
    "Workspaces": "工作区",
    "Files": "文件",
    "Folder": "文件夹",
    "Folders": "文件夹",
    "Terminal": "终端",
    "Artifact": "产物",
    "Artifacts": "产物",
    "Preview": "预览",
    "Proceed": "继续",
    "Walkthrough": "操作说明",
    "No more older messages": "没有更早的消息",
    "Plan": "计划",
    "Review": "审查",
    "Review changes": "审查更改",
    "Changes": "更改",
    "File changes": "文件更改",
    "No changes": "暂无更改",
    "No file changes": "暂无文件更改",
    "No changes to review": "暂无待审查更改",
    "Staged Changes": "暂存的更改",
    "Unstaged Changes": "未暂存的更改",
    "Staged": "已暂存",
    "Unstaged": "未暂存",
    "Uncommitted": "未提交",
    "Commit": "提交",
    "Commits": "提交",
    "Accept": "接受",
    "Reject": "拒绝",
    "Waiting for user input...": "等待用户确认……",
    "Yes, allow this time": "是，仅本次允许",
    "No (tell the agent what to do instead)": "否（改为告诉智能体应该怎么做）",
    "Skip": "跳过",
    "Allow checking C# compilers and build tools?": "允许检查 C# 编译器和构建工具吗？",
    "Apply": "应用",
    "Apply all": "全部应用",
    "Keep": "保留",
    "Discard": "放弃",
    "Allow": "允许",
    "Deny": "拒绝",
    "Always allow": "始终允许",
    "Ask every time": "每次询问",
    "Full machine": "整台电脑",
    "Turbo mode": "极速模式",
    "Turbo": "极速",
    "Every command requires approval.": "所有命令均需批准。",
    "Ask before sensitive operations.": "执行敏感操作前先询问。",
    "Run all commands without restrictions.": "不受限制地运行所有命令。",
    "all commands without restrictions.": "不受限制地运行所有命令。",
    "Custom": "自定义",
    "Unrestricted": "不受限制",
    "Sign in": "登录",
    "Sign out": "退出登录",
    "Switch account": "切换账号",
    "Continue with different account": "使用其他账号继续",
    "Having trouble? Let us know": "遇到问题？请告诉我们",
    "There was an unexpected issue setting up your account.": "设置账号时出现意外问题。",
    "Something went wrong": "出现问题",
    "Try again": "重试",
    "No results": "没有结果",
    "No results found": "未找到结果",
    "Get started": "开始使用",
    "Welcome to Antigravity": "欢迎使用 Antigravity",
    "What's new": "新增功能",
    "Release notes": "发行说明",
    "Analyzed": "已分析",
    "Checked task": "已检查任务",
    "Checking for Updates...": "正在检查更新...",
    "Connect to WSL": "连接到 WSL",
    "Conversation Log": "对话日志",
    "Docs": "文档",
    "Download the Antigravity IDE": "下载 Antigravity IDE",
    "Downloading Update...": "正在下载更新...",
    "Drag to select a region to comment": "拖动以选择要评论的区域",
    "Explore the new Antigravity": "探索全新 Antigravity",
    "Load older messages": "加载更早的消息",
    "New Window": "新建窗口",
    "No agents running": "没有正在运行的智能体",
    "Ran": "已运行",
    "Reopen Locally": "在本地重新打开",
    "Restart to Update": "重启以更新",
    "Run": "运行",
    "Setting up...": "正在设置...",
    "Untitled Conversation": "未命名对话",
    "Welcome to the new Antigravity!": "欢迎使用全新 Antigravity！",
    "Antigravity has been redesigned to put agents first with new capabilities. If you'd still like a code editor, you can download it as a separate app named Antigravity IDE.": "Antigravity 经过全新设计，以智能体优先并带来全新功能。如果你仍需要代码编辑器，可将其作为名为 Antigravity IDE 的独立应用下载。",
    "Customizations": "自定义",
    "App": "应用",
    "App Settings": "应用设置",
    "Manage application settings.": "管理应用程序设置。",
    "Not in Project": "不属于项目",
    "Shortcuts": "快捷键",
    "Provide Feedback": "提供反馈",
    "Execution": "执行方式",
    "Queued Messages": "排队消息",
    "Configure agent execution, queued message delivery, and permissions.": "配置智能体执行、排队消息发送和权限。",
    "Configure when follow-up messages are sent.": "配置后续消息的发送时机。",
    "Queue until after the current turn.": "当前轮次结束后再发送。",
    "Interrupt the agent and send immediately.": "中断智能体并立即发送。",
    "Queue": "排队发送",
    "Send Immediately": "立即发送",
    "Keyboard shortcuts": "键盘快捷键",
    "Enter Queues after the turn": "Enter 当前轮次结束后排队",
    "Alt+Enter Sends immediately": "Alt+Enter 立即发送",
    "Alt+Enter On empty prompt, sends next in queue": "Alt+Enter 提示词为空时，发送队列中的下一条",
    "Ctrl+Enter Sends immediately": "Ctrl+Enter 立即发送",
    "Ctrl+Enter On empty prompt, sends next in queue": "Ctrl+Enter 提示词为空时，发送队列中的下一条",
    "Cmd+Enter Sends immediately": "Cmd+Enter 立即发送",
    "Cmd+Enter On empty prompt, sends next in queue": "Cmd+Enter 提示词为空时，发送队列中的下一条",
    "Option+Enter Sends immediately": "Option+Enter 立即发送",
    "Option+Enter On empty prompt, sends next in queue": "Option+Enter 提示词为空时，发送队列中的下一条",
    "Shift+Enter Sends immediately": "Shift+Enter 立即发送",
    "Shift+Enter On empty prompt, sends next in queue": "Shift+Enter 提示词为空时，发送队列中的下一条",
    "Enter Sends immediately": "Enter 立即发送",
    "Alt+Enter Queues after the turn": "Alt+Enter 当前轮次结束后排队",
    "Ctrl+Enter Queues after the turn": "Ctrl+Enter 当前轮次结束后排队",
    "Cmd+Enter Queues after the turn": "Cmd+Enter 当前轮次结束后排队",
    "Option+Enter Queues after the turn": "Option+Enter 当前轮次结束后排队",
    "Shift+Enter Queues after the turn": "Shift+Enter 当前轮次结束后排队",
    "Enter On empty prompt, sends next in queue": "Enter 提示词为空时，发送队列中的下一条",
    "Queues after the turn": "当前轮次结束后排队",
    "Sends immediately": "立即发送",
    "On empty prompt, sends next in queue": "提示词为空时，发送队列中的下一条",
    "On empty prompt, sends next in queue.": "提示词为空时，发送队列中的下一条。",
    "Press Enter to send": "按 Enter 发送",
    "Press Shift+Enter for new line": "按 Shift+Enter 换行",
    "Press Ctrl+Enter to send": "按 Ctrl+Enter 发送",
    "Press Cmd+Enter to send": "按 Cmd+Enter 发送",
    "Shift+Enter for new line": "Shift+Enter 换行",
    "Enter to send": "Enter 发送",
    "Enter to select": "Enter 选择",
    "Tab to complete": "Tab 补全",
    "Esc to cancel": "Esc 取消",
    "Esc to close": "Esc 关闭",
    "Esc to dismiss": "Esc 关闭",
    "Agent Settings": "智能体设置",
    "Security Preset": "安全预设",
    "Security Presets": "安全预设",
    "Security preset": "安全预设",
    "Security presets": "安全预设",
    "Choose a predefined security preset for the agent. This controls terminal auto-execution policy, and file access policy.": "为智能体选择预设的安全方案，用于控制终端自动执行和文件访问策略。",
    "Controls what the agent is allowed to do.": "控制智能体可执行的操作。",
    "Tool Permissions": "工具权限",
    "Permissions to modify files, terminal, and MCP tools.": "修改文件、终端和 MCP 工具的权限。",
    "Learn more:": "了解更多：",
    "Learn more: ": "了解更多：",
    "Learn more about": "了解更多：",
    "Learn more about ": "了解更多：",
    "Inherit General": "继承常规设置",
    "Inherits your General settings when working in this project.": "继承常规页面中的设置。",
    "Requires manual review for all terminal commands and file accesses outside of the working folders.": "所有终端命令及工作文件夹以外的文件访问都需要手动确认。",
    "A low-risk mode that requires manual review for all terminal commands and file accesses outside of the working folders.": "一种低风险模式，所有终端命令及工作文件夹以外的文件访问都需要手动审查。",
    "All terminal commands require review. The agent can read or write to any file in the machine.": "所有终端命令都需要确认；智能体可以读写电脑上的任意文件。",
    "A mode where all terminal commands require review. The agent can read or write to any file in the machine.": "一种所有终端命令都需要审查的模式。智能体可以读写电脑上的任意文件。",
    "A mode where all terminal commands require review. The agent can read or write to any file on the machine.": "一种所有终端命令都需要审查的模式。智能体可以读写电脑上的任意文件。",
    "Disables all safety barriers for maximal iteration velocity.": "关闭所有安全限制，以获得最快的迭代速度。",
    "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.": "一种高风险模式，会禁用所有安全防护措施。智能体将拥有完全的系统访问权限，自动执行所有终端命令，并在无需审查提示的情况下读取或写入所有本地文件。",
    "Manually customize individual settings.": "手动逐项配置权限。",
    "Customize individual settings for file access and terminal execution.": "手动自定义文件访问和终端执行等各项设置。",
    "Auto-execute terminal commands": "自动执行终端命令",
    "Auto-execute commands": "自动执行命令",
    "Auto-read local files": "自动读取本地文件",
    "Auto-write local files": "自动写入本地文件",
    "Review required": "需要审查",
    "Review prompts": "审查提示",
    "Without review prompts": "无需审查提示",
    "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt. You can send feedback or read more about our policies here.": "此请求已被 Gemini 过滤器拦截。在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。请尝试换种方式描述您的提示词。您可以发送反馈或在此处了解有关我们政策的更多信息。",
    "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt. You can": "此请求已被 Gemini 过滤器拦截。在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。请尝试换种方式描述您的提示词。您可以",
    "This request was blocked by Gemini's filters.": "此请求已被 Gemini 过滤器拦截。",
    "They can occasionally trigger by mistake on safe coding, security, or biology-related queries.": "在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。",
    "Please try rephrasing your prompt.": "请尝试换种方式描述您的提示词。",
    "send feedback": "发送反馈",
    "Send feedback": "发送反馈",
    "or read more about": "或在此处了解有关",
    "our policies here": "我们政策的更多信息",
    "our policies here.": "我们政策的更多信息。",
    "read more about our policies here": "在此处了解有关我们政策的更多信息",
    "read more about our policies here.": "在此处了解有关我们政策的更多信息。",
    "This request was blocked by safety filters.": "此请求已被安全过滤器拦截。",
    "This conversation was blocked by Gemini's safety filters.": "此对话已被 Gemini 安全过滤器拦截。",
    "The model refused to generate a response because the prompt triggered safety filters.": "模型拒绝生成回复，因为提示词触发了安全过滤器。",
    "Please try rephrasing your prompt or starting a new conversation.": "请尝试换种方式描述您的提示词，或开启新对话。",
    "Blocked by safety filters": "已被安全过滤器拦截",
    "Safety filter triggered": "已触发安全过滤器",
    "Safety warning": "安全警告",
    "Claude and GPT models": "Claude 和 GPT 模型",
    "Claude and GPT Models": "Claude 和 GPT 模型",
    "Claude & GPT models": "Claude 和 GPT 模型",
    "Claude & GPT Models": "Claude 和 GPT 模型",
    "Gemini models": "Gemini 模型",
    "Gemini Models": "Gemini 模型",
    "Gemini Pro models": "Gemini Pro 模型",
    "Gemini Flash models": "Gemini Flash 模型",
    "Custom models": "自定义模型",
    "Custom Models": "自定义模型",
    "Local models": "本地模型",
    "Local Models": "本地模型",
    "Cloud models": "云端模型",
    "Cloud Models": "云端模型",
    "High-tier models": "高级模型",
    "Standard-tier models": "标准模型",
    "Fast-tier models": "快速模型",
    "Thinking models": "思考模型",
    "Reasoning models": "推理模型",
    "Vision models": "视觉模型",
    "Embedding models": "嵌入模型",
    "Five-hour limit remaining": "五小时额度剩余",
    "Five hour limit remaining": "五小时额度剩余",
    "5-hour limit remaining": "5 小时额度剩余",
    "5 hour limit remaining": "5 小时额度剩余",
    "Five-hour limit": "5 小时额度",
    "5-hour limit": "5 小时额度",
    "Weekly limit remaining": "每周额度剩余",
    "Weekly limit": "每周额度",
    "Daily limit remaining": "每日额度剩余",
    "Daily limit": "每日额度",
    "Monthly limit remaining": "每月额度剩余",
    "Monthly limit": "每月额度",
    "Requests remaining": "剩余请求次数",
    "Tokens remaining": "剩余 Token 数",
    "Remaining quota": "剩余额度",
    "Quota remaining": "剩余额度",
    "Quota usage": "额度用量",
    "Usage breakdown": "用量明细",
    "Quota reset": "额度重置",
    "Rate limits": "速率限制",
    "Usage limits": "用量限制",
    "Usage and billing": "用量与结算",
    "Usage & Billing": "用量与结算",
    "Billing & Plans": "结算与方案",
    "Billing & Subscription": "结算与订阅",
    "Current plan": "当前方案",
    "Current Plan": "当前方案",
    "Manage plan": "管理方案",
    "Manage Plan": "管理方案",
    "Upgrade plan": "升级方案",
    "Upgrade Plan": "升级方案",
    "All models in this group share this quota limit.": "该分组内的所有模型共享此额度限制。",
    "All models in this group share this limit.": "该分组内的所有模型共享此限制。",
    "Quota shared across all models in this group.": "额度由该分组内的所有模型共享。",
    "Shared across all models in this group.": "由该分组内的所有模型共享。",
    "Shared quota for models in this group.": "该分组内模型的共享额度。",
    "Shared across all models in this tier.": "由该层级内的所有模型共享。",
    "This quota applies to all models in this group.": "此额度适用于该分组内的所有模型。",
    "This limit applies to all models in this group.": "此限制适用于该分组内的所有模型。",
    "Within each group, models share a weekly limit and a 5-hour limit. Quota is consumed proportionally to the cost of the tokens. Thus, limits will last longer with shorter tasks or using more cost-effective models. The 5-hour limit smooths out aggregate demand to fairly distribute global capacity across all users, while your weekly limit is tied directly to your individual tier.": "在各个分组内，模型共享每周额度与 5 小时额度。额度会按照 Token 成本按比例消耗。因此，任务更短或使用更高性价比的模型能让额度维持更久。5 小时额度用于平滑总体需求以在所有用户间公平分配全球算力，而每周额度则直接与您的个人会员级别绑定。",
    "Attach files, folders, or rules": "附加文件、文件夹或规则",
    "Add files to context": "将文件添加到上下文",
    "Add images to context": "将图片添加到上下文",
    "Add documentation to context": "将文档添加到上下文",
    "Mention files, folders, or rules": "引用文件、文件夹或规则",
    "Reference files with @": "使用 @ 引用文件",
    "Run actions with /": "使用 / 执行操作",
    "Copy message": "复制消息",
    "Copy code": "复制代码",
    "Copy response": "复制回复",
    "Copy content": "复制内容",
    "Edit message": "编辑消息",
    "Retry message": "重试消息",
    "Regenerate response": "重新生成回复",
    "Stop generation": "停止生成",
    "Cancel generation": "取消生成",
    "Pin conversation": "置顶对话",
    "Unpin conversation": "取消置顶对话",
    "Delete conversation": "删除对话",
    "Rename conversation": "重命名对话",
    "Clear conversation": "清空对话",
    "Export conversation": "导出对话",
    "Share conversation": "分享对话",
    "View details": "查看详情",
    "Show details": "显示详情",
    "Hide details": "隐藏详情",
    "More information": "更多信息",
    "Less information": "更少信息",
    "Click to learn more": "点击了解更多",
    "Click for details": "点击查看详情",
    "Click to view details": "点击查看详情",
    "Hover for details": "悬停查看详情",
    "View documentation": "查看文档",
    "Open documentation": "打开文档",
    "See documentation": "查看文档",
    "Subagent status": "子智能体状态",
    "Task details": "任务详情",
    "Subagent details": "子智能体详情",
    "View subagent transcript": "查看子智能体运行记录",
    "View task logs": "查看任务日志",
    "View step logs": "查看步骤日志",
    "Auto-approve terminal commands": "自动批准终端命令",
    "Auto-approve commands": "自动批准命令",
    "Auto-approve file changes": "自动批准文件更改",
    "Auto-approve tool calls": "自动批准工具调用",
    "Prompt for approval": "提示需要批准",
    "Prompt for review": "提示需要审查",
    "Requires approval": "需要批准",
    "Requires review": "需要审查",
    "Require approval for all terminal commands": "所有终端命令均需批准",
    "Require review for all terminal commands": "所有终端命令均需审查",
    "Allow terminal commands without review": "无需审查即可运行终端命令",
    "Allow file reads without review": "无需审查即可读取文件",
    "Allow file writes without review": "无需审查即可写入文件",
    "Allow file modifications without review": "无需审查即可修改文件",
    "Allow reading files outside workspace": "允许读取工作区外的文件",
    "Allow writing files outside workspace": "允许写入工作区外的文件",
    "Allow modifying files outside workspace": "允许修改工作区外的文件",
    "Allow network access to URLs": "允许访问指定网址",
    "Allow all URLs": "允许所有网址",
    "Deny all URLs": "拒绝所有网址",
    "Allow all paths": "允许所有路径",
    "Deny all paths": "拒绝所有路径",
    "Switch model": "切换模型",
    "Change model": "更改模型",
    "Default model": "默认模型",
    "Recommended model": "推荐模型",
    "Experimental model": "实验性模型",
    "Preview model": "预览模型",
    "Agent settings and permissions for conversations outside of projects.": "为项目外的对话配置智能体设置和权限。",
    "Agent settings and permissions for this project.": "配置此项目的智能体设置和权限。",
    "Agent Behavior": "智能体行为",
    "Artifact Review Policy": "产物审查策略",
    "Specifies Agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.": "指定智能体在请求审查产物时的行为；产物是它为丰富对话体验而创建的文档。",
    "File Permissions": "文件权限",
    "File Access Rules": "文件访问规则",
    "Configure allowed and denied paths for file reads and writes.": "配置允许或禁止读写的文件路径。",
    "Network Permissions": "网络权限",
    "Network Access Rules": "网络访问规则",
    "Configure allowed and denied URLs for reading.": "配置允许或禁止读取的网址。",
    "Terminal & Tooling Permissions": "终端与工具权限",
    "Terminal Commands": "终端命令",
    "Configure allowed terminal commands.": "配置允许执行的终端命令。",
    "Commands Outside Sandbox": "沙箱外命令",
    "Configure allowed commands outside the sandbox.": "配置允许在沙箱外执行的命令。",
    "Local Permissions": "本地权限",
    "Configure global allowed and denied resource permissions.": "配置全局允许和禁止的资源权限。",
    "Manage your notification preferences.": "管理您的通知偏好设置。",
    "Enable Notifications for Agent": "启用智能体通知",
    "Show system notifications when your action is needed or the agent finishes.": "当需要您处理或智能体完成时显示系统通知。",
    "Sound": "声音",
    "Enable Sounds for Agent": "启用智能体提示音",
    "Play a sound when your action is needed or the agent finishes.": "当需要您处理或智能体完成时播放提示音。",
    "Volume": "音量",
    "Set the volume of agent sounds.": "设置智能体提示音的音量。",
    "global permissions": "全局权限",
    "Global Permissions": "全局权限",
    "when working in these conversations.": "（在此类对话中）。",
    "when working in these conversations": "（在此类对话中）",
    "Also includes": "还会应用",
    "global settings": "全局设置",
    "when working in this project.": "（在此项目中）。",
    "when working in this project": "（在此项目中）",
    "when working": "在",
    "in this project": "此项目中",
    "in these conversations": "此类对话中",
    "Chat Settings": "对话设置",
    "Verbose Agent Chat": "显示智能体详细过程",
    "Display and preserve intermediate thinking steps.": "显示并保留中间思考步骤。",
    "Conversation Width": "对话宽度",
    "Configure the maximum width of the conversation panel.": "配置对话面板的最大宽度。",
    "Narrow": "窄",
    "Wide": "宽",
    "Select light, dark, or inherit system settings.": "选择浅色、深色或跟随系统设置。",
    "Light Theme": "浅色主题",
    "Dark Theme": "深色主题",
    "Preset": "预设",
    "Default Light": "默认浅色",
    "Default Dark": "默认深色",
    "Background": "背景",
    "Foreground": "前景",
    "Accent": "强调色",
    "Models & Usage": "模型与用量",
    "Refresh quota and credits data": "刷新额度和点数数据",
    "Manage your model quota and credits.": "管理模型额度和 AI 点数。",
    "Your Plan:": "当前方案：",
    "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "可以升级到 Google AI Ultra 方案以获得更高的速率限制。",
    "Upgrade": "升级",
    "Model Credits": "模型点数",
    "Enable AI Credit Overages": "额度用尽后使用 AI 点数",
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "开启后，模型额度用尽时 Antigravity 将使用 AI 点数完成请求；始终优先使用模型额度。",
    "Model Quota": "模型额度",
    "Gemini Models": "Gemini 模型",
    "Claude and GPT models": "Claude 和 GPT 模型",
    "Weekly Limit Remaining": "每周额度剩余",
    "Five Hour Limit Remaining": "五小时额度剩余",
    "Manage your plan, credentials, and general preferences.": "管理方案、登录凭据和常规偏好。",
    "Enable Telemetry": "启用使用情况数据",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "开启后，Antigravity 会收集使用数据，帮助 Google 改进性能和功能。",
    "Marketing Emails": "产品推广邮件",
    "Receive product updates, tips, and promotions from Google Antigravity via email.": "通过电子邮件接收 Google Antigravity 的产品更新、技巧和推广信息。",
    "Email": "电子邮箱",
    "Sign Out": "退出登录",
    "By using this app, you agree to its": "使用本应用即表示你同意其",
    "Terms of Service": "服务条款",
    "Browser Settings": "浏览器设置",
    "Configure the browser subagent. It requires": "配置浏览器子智能体。需要安装",
    "to be installed.": "。",
    "The browser subagent can be invoked by typing /browser in the conversation input box.": "在对话输入框中输入 /browser 即可调用浏览器子智能体。",
    "Browser Javascript Execution Policy": "浏览器 JavaScript 执行策略",
    "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "控制智能体能否运行自定义 JavaScript 来自动完成复杂的浏览器操作。",
    "Actuation Permissions": "浏览器操作权限",
    "Browser Actuation Rules": "浏览器操作规则",
    "Configure allowed and denied URLs for browser actuation.": "配置允许或禁止执行浏览器操作的网址。",
    "Configure default behaviors, skills, and MCP servers.": "配置默认行为、技能和 MCP 服务器。",
    "Token Usage": "Token 用量",
    "The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.": "以下明细显示技能、规则和 MCP 等自定义内容占用的 Token；超出预算时，较大的自定义内容将被自动截断。",
    "Global": "全局",
    "Copy path": "复制路径",
    "Prevent Sleep": "阻止系统休眠",
    "Prevent the computer from sleeping while the app is running.": "应用运行时阻止电脑进入睡眠。",
    "Keep In Menu Bar": "在菜单栏中保留",
    "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "关闭所有窗口后仍让应用在后台运行，并可从菜单栏访问。",
    "Notification Settings": "通知设置",
    "To modify notification settings, open your operating system's system preferences.": "若要修改通知设置，请打开操作系统的系统设置。",
    "Open System Preferences": "打开系统设置"
    ,"Keyboard shortcuts for quick navigation and control.": "用于快速导航和控制的键盘快捷键。",
    "Open Conversation Picker": "打开对话选择器",
    "Open File Search": "打开文件搜索",
    "Focus Input": "聚焦输入框",
    "NAVIGATION": "导航",
    "Navigation": "导航",
    "File Picker": "文件选择器",
    "Select Previous Conversation": "选择上一个对话",
    "Select Next Conversation": "选择下一个对话",
    "Previous Pane Tab": "上一个面板标签页",
    "Next Pane Tab": "下一个面板标签页",
    "Open Settings": "打开设置",
    "CONVERSATION": "对话",
    "Conversation": "对话",
    "Toggle Model Selector": "打开或关闭模型选择器",
    "Toggle Voice Recording": "打开或关闭语音录制",
    "Find in Pane": "在面板中查找",
    "Add to Chat/Quote": "添加到对话或引用",
    "LAYOUT CONTROLS": "布局控制",
    "Layout Controls": "布局控制",
    "Toggle Auxiliary Pane": "打开或关闭辅助面板",
    "Commands": "命令",
    "Type to search...": "输入内容以搜索……",
    "Collapse All Folders": "折叠所有文件夹",
    "Expand All Folders": "展开所有文件夹",
    "Open Keyboard Shortcuts": "打开键盘快捷键",
    "Provide feedback": "提供反馈",
    "to navigate": "导航",
    "to select": "选择",
    "Installed MCP Servers": "已安装的 MCP 服务器",
    "Add MCP": "添加 MCP",
    "Open MCP Config": "打开 MCP 配置",
    "Build With Google Plugins": "使用 Google 插件构建",
    "Customize": "自定义",
    "Show": "显示",
    "more...": "项……",
    "Error:": "错误：",
    "[MCP Proxy] Socket connection error:": "[MCP 代理] 套接字连接错误：",
    "connection closed: calling": "连接已关闭；调用",
    "client is closing": "客户端正在关闭",
    "% of the customization budget is available.": "% 的自定义内容预算可用。",
    "**STOP AND VERIFY**: Before running any command or tool that results in irreversible data loss, you MUST obtain explicit user consent. When in doubt, ask. It is better to wait for confirmation than to accidentally delete production data or critical project assets. Use this for: - SQL: DROP TABLE/VIEW/SCHEMA/DATABASE, TRUNCATE, or broad DELETE (missing WHERE or using 1=1). - Cloud Storage: gsutil rm or gcloud storage rm targeting production data or critical buckets. - Infrastructure: gcloud projects delete, deleting Spanner/BigQuery/Dataproc resources, deleting secrets, or KMS key destruction.": "**停止并确认**：运行任何可能造成不可逆数据丢失的命令或工具前，必须先获得用户明确同意。如有疑问，应先询问，避免误删生产数据或关键项目资产。适用于：SQL 删除或清空操作；删除生产环境云存储数据；删除云项目、数据库资源、密钥或 KMS 密钥等基础设施操作。",
    "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 自定义系统的完整指南与参考，用于说明自定义内容的工作方式、加载优先级和发现机制，并指导创建技能、规则、插件、钩子及 MCP 服务器。",
    "Use these skills when you need to manage user roles, inspect permissions, and verify security-related configuration parameters.": "需要管理用户角色、检查权限或核验安全相关配置参数时使用这些技能。",
    "You're an expert in AlloyDB Omni running in a container. You can help users with related tasks such as starting, stopping, listing, connecting to AlloyDB Omni instance running in a container, and querying for logs.": "用于管理容器中运行的 AlloyDB Omni，包括启动、停止、列出和连接实例，以及查询日志。",
    "Use these skills when you need to explore the database structure, identify schema objects like views and triggers, and execute SQL queries to interact with your data.": "需要探索数据库结构、识别视图和触发器等架构对象，或执行 SQL 查询处理数据时使用这些技能。",
    "Use these skills when you need to audit database health, identify storage bloat, find broken indexes, and verify tablespace or maintenance configurations.": "需要审计数据库健康状况、识别存储膨胀、查找损坏索引，或核验表空间和维护配置时使用这些技能。",
    "You're an expert in AlloyDB Omni Operator running in Kubernetes. You can help users with related tasks such as creating, managing, and monitoring AlloyDB Omni DBClusters.": "用于在 Kubernetes 中通过 AlloyDB Omni Operator 创建、管理和监控 AlloyDB Omni 数据库集群。",
    "Use these skills when you need to troubleshoot production issues by identifying locks, tracking long-running transactions, and getting a high-level view of server state.": "需要通过识别锁、跟踪长时间运行的事务和查看服务器整体状态来排查生产问题时使用这些技能。",
    "Global Permissions": "全局权限",
    "Tool Permissions": "工具权限",
    "Modify permissions for file, terminal, and MCP tools.": "修改文件、终端和 MCP 工具的权限。",
    "Plan Review Policy": "计划审查策略",
    "Whether the agent asks you to review its documents.": "智能体在生成文档时是否请求您进行审查。",
    "Controls the actions the agent can take.": "控制智能体可执行的操作。",
    "Type / and select plan to have the agent generate a plan.": "输入 / 并选择 plan 以让智能体生成计划。",
    "Other Customizations": "其他自定义",
    "No MCP servers installed": "未安装 MCP 服务器",
    "Use Add MCP to browse the store, or add a custom server via the MCP config.": "使用“添加 MCP”浏览商店，或通过 MCP 配置添加自定义服务器。",
    "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "以下明细显示规则、技能和 MCP 等自定义内容占用的 Token 用量。超出预算时，较大的规则将降级为路径指针，较大的自定义内容将被自动排除。",
    "Always Review": "始终审查",
    "Never Review": "从不审查",
    "Ask Every Time": "每次询问",
    "Allow All": "允许全部",
    "Deny All": "拒绝全部",
    "Baseline model quota reached": "已达到基础模型额度上限",
    "See Plans": "查看方案",
    "Enable Overages": "开启超额点数",
    "Disable Overages": "停用超额点数",
    "Contrast": "对比度",
    "Strong": "高对比度",
    "Always Proceed": "始终继续",
    "Always Ask": "始终询问",
    "Modified in": "已在以下位置修改：",
    "and select": "并选择",
    "to have the agent generate a plan.": "以让智能体生成计划。",
    "to have the agent generate a plan": "以让智能体生成计划",
    "If on a supported paid plan, you can use AI credits in the interim.": "如果使用受支持的付费方案，期间可以使用 AI 点数。",
    "Individual quota reached": "已达到个人额度上限",
    "Individual quota reached.": "已达到个人额度上限。",
    "Please upgrade your subscription to increase your limits.": "请升级订阅以提升额度限制。",
    "Please upgrade your subscription to increase your limits": "请升级订阅以提升额度限制",
    "Individual quota": "个人额度",
    "Quota reached": "已达额度上限",
    "Quota reached.": "已达额度上限。",
    "subagents": "子智能体",
    "subagent": "子智能体"
  });

  const DICT = Object.assign(Object.create(null), extraDictionary, dictionary);
  const DICT_LOWER = Object.create(null);
  for (const key of Object.keys(DICT)) {
    if (key.includes(" ")) {
      const low = key.replace(/…/g, "...").toLowerCase();
      if (DICT_LOWER[low] === undefined) DICT_LOWER[low] = DICT[key];
    }
  }

  function lookupDict(trimmed) {
    if (typeof DICT[trimmed] === "string") return DICT[trimmed];
    const norm = trimmed.includes("…") ? trimmed.replace(/…/g, "...") : trimmed;
    if (norm !== trimmed && typeof DICT[norm] === "string") return DICT[norm];
    if (trimmed.includes(" ") && /^[A-Z+]/.test(trimmed)) {
      const lowVal = DICT_LOWER[norm.toLowerCase()];
      if (typeof lowVal === "string") return lowVal;
    }
    return null;
  }

  const skippedSelectorList = [
    "textarea",
    "input",
    "pre",
    "code",
    "kbd",
    "samp",
    "style",
    "script",
    "noscript",
    "[contenteditable='true']",
    "[role='textbox']",
    ".code-line",
    "[data-file-uri]",
    "[data-diff-type]",
    "[data-line-start]",
    ".token",
    "[data-markdown-root]",
    "[data-testid='user-message-content']",
    ".agy-user-bubble",
    ".prose",
    ".markdown",
    "[class*='chat-message']",
    ".monaco-editor",
    ".monaco-diff-editor",
    ".xterm",
    "[class*='onyx-key']",
    "[data-testid='conversation-row-sidebar'] a[href^='/c/']",
    "[data-testid='conversation-row-sidebar'] span.truncate",
    "[data-testid='conversation-row-history'] a[href^='/c/']",
    "[data-testid='conversation-row-history'] span.truncate",
    "[data-testid='conversation-navigator-turn']"
  ];
  const skippedSelector = skippedSelectorList.join(",");
  const attrSkippedSelector = skippedSelectorList
    .filter((s) => s !== "textarea" && s !== "input" && s !== "[contenteditable='true']" && s !== "[role='textbox']")
    .join(",");

  // Skill descriptions are located by their stable technical identifiers.
  // This keeps the Chinese UI useful even when upstream English copy changes.
  const skillSummaries = Object.freeze({
    "accidental-data-loss-prevention": "执行可能造成不可逆数据丢失的操作前，强制停止并取得用户明确同意，涵盖数据库、云存储和基础设施删除操作。",
    "agy-customizations": "Antigravity 自定义系统指南，说明加载优先级和发现机制，并指导创建技能、规则、插件、钩子及 MCP 服务器。",
    "alloydb-omni-access-control": "管理 AlloyDB Omni 用户角色、检查权限，并核验安全相关配置参数。",
    "alloydb-omni-container": "管理容器中的 AlloyDB Omni，包括启动、停止、列出、连接实例和查询日志。",
    "alloydb-omni-data": "探索 AlloyDB Omni 数据库结构、识别视图和触发器等对象，并执行 SQL 查询。",
    "alloydb-omni-health": "审计 AlloyDB Omni 健康状况，检查存储膨胀、损坏索引、表空间和维护配置。",
    "alloydb-omni-kubernetes": "通过 Kubernetes 中的 AlloyDB Omni Operator 创建、管理和监控数据库集群。",
    "alloydb-omni-monitor": "通过锁、长事务和服务器状态排查 AlloyDB Omni 生产问题。",
    "alloydb-omni-optimize": "调整 AlloyDB Omni 数据库引擎设置、管理扩展，并优化列式引擎的分析性能。",
    "alloydb-omni-performance": "分析查询性能、生成执行计划、检查表和列统计信息，并监控数据库活动。",
    "alloydb-omni-replication": "监控 AlloyDB Omni 复制健康状况、节点同步状态和发布表。",
    "alloydb-postgres-access-management": "管理 AlloyDB for PostgreSQL 用户、角色和权限，并核验安全配置。",
    "alloydb-postgres-admin": "创建 AlloyDB 集群和实例、监控创建进度，并查看环境配置与健康信息。",
    "alloydb-postgres-data": "探索 AlloyDB for PostgreSQL 架构、识别视图和触发器，并执行自定义 SQL 查询。",
    "alloydb-postgres-health": "优化存储、检查索引和表统计信息，并管理自动清理与表空间配置。",
    "alloydb-postgres-monitor": "排查慢查询、分析执行计划、识别高资源进程，并监控系统指标。",
    "alloydb-postgres-optimize": "发现和管理 PostgreSQL 扩展，并调整内存与服务器配置等引擎设置。",
    "alloydb-postgres-replication": "监控复制和节点同步状态，保障 AlloyDB 集群的高可用与数据分布。",
    "antigravity-guide": "Google Antigravity、Antigravity IDE、CLI、SDK、快捷命令及自定义功能的完整使用指南。",
    "bigquery": "提供 BigQuery 专用知识与规范，涵盖 SQL 优化、BigFrames、BigQuery ML/AI 和图分析。",
    "bigquery-data-transfer-service": "发现并检查 BigQuery 数据传输服务配置，识别现有数据导入管道和数据源元数据。",
    "building-data-apps": "使用 React、Vite 或 Streamlit 构建连接 GCP 数据源的现代数据应用、仪表板和交互式报告。",
    "cloud-sql-mysql-admin": "创建 Cloud SQL for MySQL 实例、数据库和用户，克隆环境并监控基础设施操作。",
    "cloud-sql-mysql-data": "探索 MySQL 架构、执行 SQL 查询，并检查查询执行计划。",
    "cloud-sql-mysql-lifecycle": "管理 MySQL 备份、恢复和实例克隆，保障数据持久性并支持恢复测试。",
    "cloud-sql-mysql-monitor": "排查 MySQL 慢查询、分析系统指标，并识别表碎片和唯一索引缺失等问题。",
    "cloud-sql-postgres-admin": "创建 Cloud SQL for PostgreSQL 实例、数据库和用户，克隆环境并监控操作进度。",
    "cloud-sql-postgres-data": "探索 PostgreSQL 数据库结构、发现视图和存储过程，并执行自定义 SQL 查询。",
    "cloud-sql-postgres-health": "审计 PostgreSQL 健康状况，检查存储膨胀、无效索引、表统计和自动清理配置。",
    "cloud-sql-postgres-lifecycle": "管理 PostgreSQL 备份、恢复、主版本升级兼容性和实例生命周期。",
    "cloud-sql-postgres-monitor": "排查 PostgreSQL 性能瓶颈、分析执行计划和高资源进程，并监控系统指标。",
    "cloud-sql-postgres-replication": "监控 PostgreSQL 复制和同步状态，并审计数据库角色与安全设置。",
    "cloud-sql-postgres-vectorassist": "根据性能需求设置并优化可用于生产环境的 PostgreSQL 向量工作负载。",
    "cloud-sql-postgres-view-config": "发现和管理 PostgreSQL 扩展，并调整内存及服务器配置等引擎参数。",
    "cloud-sql-sqlserver-admin": "创建 Cloud SQL for SQL Server 实例、数据库和用户，克隆环境并监控操作。",
    "cloud-sql-sqlserver-data": "探索 SQL Server 架构、执行 SQL 查询，并通过系统指标监控性能。",
    "cloud-sql-sqlserver-lifecycle": "管理 SQL Server 备份、恢复和实例克隆，保障数据生命周期与可恢复性。",
    "cloud-sql-sqlserver-monitor": "排查 SQL Server 慢查询并分析系统级监控指标。",
    "data-autocleaning": "为 Dataform、dbt 和 BigQuery 管道自动执行数据导入、转换、架构映射及质量清理。",
    "dataform-bigquery": "为 BigQuery ELT 创建、修改和优化 Dataform 项目、SQLX 操作、数据源声明及工作流配置。",
    "dbt-bigquery": "创建、修改和优化面向 BigQuery 的 dbt 模型、项目与数据转换管道。",
    "discovering-gcp-data-assets": "在 Google Cloud 中查找和检查 BigQuery、BigLake、Spanner 等数据资产及其架构和治理元数据。",
    "federate-lakehouse-catalog": "将 Google Cloud Lakehouse 目录连接到 Databricks Unity 或 AWS Glue 等远程 Iceberg REST 目录。",
    "firestore-data": "执行 Firestore 文档增删改查、集合层级探索和结构化查询。",
    "gcloud-auth-verification": "诊断并解决 gcloud、bq、Dataform 或 Python 库的 Google Cloud 身份验证和 ADC 问题。",
    "gcp-composer-troubleshooting": "排查 Cloud Composer 和 Airflow 管道或 DAG 失败，并生成根因分析报告。",
    "gcp-data-pipelines": "构建和管理 Google Cloud 数据管道，并将任务分派给 dbt、Dataflow、Dataform、Spark、DTS 或 Composer。",
    "gcp-dataflow": "编写、打包、运行和排查 Apache Beam Dataflow 管道，包括 Flex Template、Cloud Build 和性能诊断。",
    "gcp-managed-airflow-migrations": "迁移托管 Airflow 或 Cloud Composer DAG，检查兼容性并处理 Airflow 2 和 3 的破坏性变更。",
    "gcp-pipeline-orchestration": "使用 Cloud Composer 编排 dbt、Notebook、Spark、Dataform、Python 脚本和 BigQuery SQL 管道。",
    "gcp-pipeline-resource-provisioning": "通过 deployment.yaml 声明并部署 BigQuery、Dataform、Dataproc、DTS 等数据管道资源。",
    "gcp-spark": "在 Dataproc 集群或 Serverless 上开发和运行 Spark，连接 BigLake、BigQuery 和 Spanner 并排查故障。",
    "gcs-security-assessment": "评估 Google Cloud Storage 存储桶或项目的安全状态、风险和 SAIF 合规性。",
    "managing-python-dependencies": "正确管理 Python 依赖，避免全局安装；适用于项目、Notebook、第三方库和虚拟环境配置。",
    "ml-best-practices": "机器学习和数据分析最佳实践，涵盖聚类、分类、回归、预测、统计检验、模型比较和 BigQuery ML。",
    "notebook-guidance": "使用 Jupyter Notebook 进行数据分析、探索和可视化，涵盖执行验证、依赖、绘图及 BigQuery 工作流。",
    "orca-cli": "通过 orca CLI 操作由 Orca 托管的工作树、目录上下文、终端、仓库、自动化任务、工作树评论以及 Orca 内置浏览器。",
    "orca-computer-use": "通过 orca computer 在后台操控本地应用窗口的图形界面（可访问性树、点击、输入、菜单、弹窗与截图），不抢占前景窗口或键鼠。",
    "orchestration": "在独立的 Orca 工作智能体中运行任务并回收结果，支持多智能体并行拆分、任务 DAG 监控及跨智能体协作。",
    "skill-repair": "修复并重新安装失败的智能体技能，并在修复后精确更新 manifest.json。",
    "spanner-data": "探索 Spanner 数据库结构、发现表和图等对象，并执行自定义 SQL 查询。",
    "swarm_pane": "仅适用于活动 /swarm 会话的协调者，用于编写集群界面概览的目标、工作分组和截图时间线；请在派发首批工作智能体前加载。",
    "automation": "交互式引导设计并创建定时后台自动化任务（如定时汇总邮件、每周待办等）。",
    "generative_ui": "在对话内或独立工件中渲染丰富的交互式 HTML 微件、图表、数据可视化与教育引导。",
    "mcp-app-development": "为 Antigravity 构建、打包和调试 MCP 应用：将 MCP 服务器工具的结果以交互式界面渲染在对话、侧边面板或侧边栏全屏页面中。",
    "migrate-agent-settings": "将其他编程智能体（Claude Code、Codex、Cursor、Gemini CLI）中的 MCP 服务器、技能、斜杠命令、子智能体及指令文件迁移为一个新的 Antigravity 插件。",
    "migrate-workflows": "自动将旧版工作流迁移为全局或工作区标准技能，安全归档旧工作流文件。",
    "permissioned-github": "与 GitHub 进行交互的操作规范；当命令因智能体环境限制而失败时向用户请求权限。",
    "run-workflow": "编写并运行动态工作流脚本，通过 Python 脚本和 agent、parallel、pipeline、phase 等机制协调多个智能体协作。",
    "plugin": "管理和创建插件（包含技能、智能体、规则、MCP 服务器及钩子的命名空间包，支持整体安装、启用与禁用）。",
    "ponytail": "采用极简、高效、无冗余的资深工程师方案，优先运用标准库与平台原生能力，拒绝过度工程化。",
    "ponytail-audit": "对整个代码库进行过度工程化审计，列出可删除、简化或用标准库/原生功能替代的建议清单。",
    "ponytail-debt": "汇总代码库中的待办与技术债务注释（ponytail 注释），生成跟踪清单。",
    "ponytail-gain": "以精简记分板形式展示精简方案带来的代码减少量、成本节约与速度提升收益。",
    "ponytail-help": "精简模式所有指令、技能与使用方式的快速参考指南卡片。",
    "ponytail-review": "专注于审查过度工程化并查找可删除项，指出重复造轮子、多余依赖与无用抽象。",
    "conversations": "通过 HTTP+JSON 接口以编程方式管理本地 Antigravity 对话：支持新建、列出、查看元数据与运行状态，以及重命名、归档、置顶、标星、分组和删除对话。",
    "swarm": "（预览 · 消耗较高额度）并行运行智能体蜂群：多个智能体各自在独立对话中围绕同一任务协同工作，通过共享留言板同步进展与互审。",
    "native_swarm": "（预览 · 消耗较高额度）并行运行智能体蜂群：多个智能体各自在独立对话中围绕同一任务协同工作，通过共享留言板同步进展与互审。",
    "swarm_monitor": "专用于蜂群模式中的监控工作节点：定时检查整个蜂群是否停滞，并唤醒可推进任务的成员。",
    "swarm_narrator": "专用于蜂群模式中的播报工作节点：监听共享留言板并实时维护用户概览页状态数据。",
    "ui-extension": "为 Antigravity 构建、打包、运行和调试 UI 扩展（在侧边面板渲染并通过 Node.js Sidecar SDK 提供服务的交互式 Web 面板）。",
    "ui-plugin-navigation": "发现与当前任务相关的 UI 插件面板，并在对话中提供一键在侧边面板打开/切换的快捷入口。"
  });

  const originalTextNodes = window.__agZhOrigTextMap || (window.__agZhOrigTextMap = new WeakMap());
  const originalAttributes = window.__agZhOrigAttrMap || (window.__agZhOrigAttrMap = new WeakMap());
  let translatedHitCount = 0;

  function setTranslatedText(node, value) {
    const current = node.nodeValue;
    const rec = originalTextNodes.get(node);
    const orig = rec && rec.last === current ? rec.orig : current;
    originalTextNodes.set(node, { orig, last: value, sig: PACK_SIGNATURE });
    translatedHitCount++;
    if (current !== value) node.nodeValue = value;
  }

  function rememberAttribute(element, attribute, original, translated) {
    let values = originalAttributes.get(element);
    if (!values) {
      values = new Map();
      originalAttributes.set(element, values);
    }
    const rec = values.get(attribute);
    const orig = rec && rec.last === original ? rec.orig : original;
    values.set(attribute, { orig, last: translated, sig: PACK_SIGNATURE });
    translatedHitCount++;
  }

  function translateSkillCard(nameNode, summary) {
    const dialog = nameNode.parentElement && nameNode.parentElement.closest("[role='dialog']");
    if (!dialog) return;
    const walker = document.createTreeWalker(dialog, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    const start = nodes.indexOf(nameNode);
    if (start < 0) return;
    for (let index = start + 1; index < Math.min(nodes.length, start + 30); index++) {
      const candidate = nodes[index];
      if (shouldSkip(candidate)) continue;
      const rec = originalTextNodes.get(candidate);
      if (rec && rec.last === candidate.nodeValue) {
        if (rec.sig === PACK_SIGNATURE) return;
        const origText = rec.orig.trim();
        setTranslatedText(candidate, rec.orig.replace(origText, () => summary));
        return;
      }
      const text = (candidate.nodeValue || "").trim();
      if (!text || text === "Global" || text === "全局") continue;
      if (Object.prototype.hasOwnProperty.call(skillSummaries, text)) return;
      if (text.length < 20) continue;
      setTranslatedText(candidate, candidate.nodeValue.replace(text, () => summary));
      return;
    }
  }

  function translateSkillCards(root) {
    const scope = root && root.nodeType === Node.TEXT_NODE ? root.parentElement : root;
    if (!scope || (!scope.ownerDocument && scope !== document)) return;
    const targets = [];
    if (scope.closest && scope.closest("[role='dialog']")) {
      targets.push(scope);
    } else if (scope.querySelectorAll) {
      scope.querySelectorAll("[role='dialog']").forEach((d) => targets.push(d));
    }
    if (targets.length === 0) return;
    const names = [];
    for (const target of targets) {
      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const name = (node.nodeValue || "").trim();
        if (Object.prototype.hasOwnProperty.call(skillSummaries, name)) names.push(node);
      }
    }
    for (const nameNode of names) translateSkillCard(nameNode, skillSummaries[nameNode.nodeValue.trim()]);
  }

  function translateDuration(str) {
    if (!str) return "";
    let s = str.trim();
    if (s === "<1m" || s === "< 1m") return "不到 1 分钟";
    let compact = s.match(/^(\d+d)?\s*(\d+h)?\s*(\d+m)?\s*(\d+s)?$/i);
    if (compact && (compact[1] || compact[2] || compact[3] || compact[4])) {
      let parts = [];
      if (compact[1]) parts.push(compact[1].replace(/d/i, " 天 "));
      if (compact[2]) parts.push(compact[2].replace(/h/i, " 小时 "));
      if (compact[3]) parts.push(compact[3].replace(/m/i, " 分钟 "));
      if (compact[4]) parts.push(compact[4].replace(/s/i, " 秒 "));
      return parts.join("").replace(/\s+/g, " ").trim();
    }
    return s
      .replace(/(\d+)\s*days?/gi, "$1 天")
      .replace(/(\d+)\s*hours?/gi, "$1 小时")
      .replace(/(\d+)\s*minutes?/gi, "$1 分钟")
      .replace(/(\d+)\s*seconds?/gi, "$1 秒")
      .replace(/,\s*/g, " ")
      .trim();
  }

  function restoreDuration(str) {
    if (!str) return "";
    return str
      .replace(/(\d+)\s*天/g, "$1 days, ")
      .replace(/(\d+)\s*小时/g, "$1 hours, ")
      .replace(/(\d+)\s*分钟/g, "$1 minutes, ")
      .replace(/(\d+)\s*秒/g, "$1 seconds, ")
      .replace(/,\s*$/, "")
      .trim();
  }

  const englishMonths = {
    January: "1", February: "2", March: "3", April: "4",
    May: "5", June: "6", July: "7", August: "8",
    September: "9", October: "10", November: "11", December: "12",
    Jan: "1", Feb: "2", Mar: "3", Apr: "4", Jun: "6",
    Jul: "7", Aug: "8", Sep: "9", Oct: "10", Nov: "11", Dec: "12"
  };

  function translateDate(str) {
    if (!str) return "";
    let s = str.trim();
    return s.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/gi, (_, m, d, y) => {
      const monthNum = englishMonths[m.charAt(0).toUpperCase() + m.slice(1).toLowerCase()] || m;
      return `${y} 年 ${monthNum} 月 ${d} 日`;
    });
  }

  function translateLimitName(str) {
    const s = (str || "").trim().toLowerCase();
    if (s === "5-hour" || s === "5 hour" || s === "five hour" || s === "5-hours" || s === "5 hours") return "5 小时";
    if (s === "weekly") return "每周";
    if (s === "daily") return "每日";
    if (s === "monthly") return "每月";
    return str;
  }

  function resolveContextualTranslation(trimmed, contextEl, baseVal) {
    if (!contextEl || typeof contextEl.closest !== "function") return baseVal;
    if (trimmed === "Plan" && baseVal === "计划" && contextEl.closest("[role='dialog']")) {
      return "方案套餐";
    }
    if (trimmed === "System" && baseVal === "跟随系统" && contextEl.closest("h1, h2, h3, [role='heading']")) {
      return "系统";
    }
    if (trimmed === "Default") {
      if (contextEl.closest("[data-testid='permissions-default-tag']")) {
        return "全局默认";
      }
      if (contextEl.closest("[data-testid='permissions-preset-option-default'], [data-testid='permissions-selector-trigger']")) {
        return "敏感确认 (Default)";
      }
      const permOpt = contextEl.closest("[role='option'], [role='menuitem']");
      const optTxt = permOpt ? permOpt.textContent || "" : "";
      if (optTxt.includes("Ask before sensitive operations") || optTxt.includes("执行敏感操作前")) {
        return "敏感确认 (Default)";
      }
    }
    if (
      trimmed === "View" &&
      baseVal === "视图" &&
      contextEl.closest("button") &&
      !contextEl.closest("[aria-haspopup], [role='menuitem'], [role='menu'], header")
    ) {
      return "查看";
    }
    if (trimmed === "Actions" && baseVal === "操作") {
      const menuContainer = contextEl.closest("[role='menu'], [data-radix-popper-content-wrapper]");
      if (menuContainer && !contextEl.closest("[role='dialog'], [cmdk-list]")) {
        const mTxt = menuContainer.textContent || "";
        if (mTxt.includes("Mentions") || mTxt.includes("提及引用") || mTxt.includes("Add Context") || mTxt.includes("添加上下文")) {
          return "快捷指令 (/)";
        }
      }
    }
    if (trimmed === "Blocked" && baseVal === "已阻塞" && !contextEl.closest("[data-testid='conversation-row-sidebar']")) {
      const aria = contextEl.getAttribute ? contextEl.getAttribute("aria-label") || "" : "";
      if (aria.startsWith("Blocked") || contextEl.closest("[class*='destructive']")) {
        return "已受限";
      }
    }
    return baseVal;
  }

  function formatQuotaModelZh(rawModel) {
    const m = String(rawModel || "").trim();
    return !m || /^this model$/i.test(m) ? "该模型" : m;
  }

  function translateQuotaExhaustedZh(trimmed) {
    if (!trimmed || (!trimmed.includes("quota") && !trimmed.includes("AI Credit"))) return null;
    const mReset = trimmed.match(/^Your quota for (.+?) will reset on (.+?)\.\s*Switch to another available model to continue\.?$/i);
    if (mReset) {
      const mod = formatQuotaModelZh(mReset[1]);
      return (mod === "该模型" ? "该模型" : mod + " ") + "的配额将于 " + mReset[2].trim() + " 重置。请切换至其他可用模型继续。";
    }
    const mReached = trimmed.match(/^Your quota for (.+?) has been reached\.\s*Switch to another available model to continue\.?$/i);
    if (mReached) {
      const mod = formatQuotaModelZh(mReached[1]);
      return (mod === "该模型" ? "该模型" : mod + " ") + "的配额已用尽。请切换至其他可用模型继续。";
    }

    let rest = trimmed;
    const parts = [];
    const mCredits = rest.match(/^You need (?:at least (\d+)|more) AI Credits to send messages\.\s*To continue using (.+?) now, purchase more AI Credits\.?\s*/i);
    if (mCredits) {
      const needPart = mCredits[1] ? "至少 " + mCredits[1] + " " : "更多 ";
      const mod = formatQuotaModelZh(mCredits[2]);
      parts.push("发送消息需要" + needPart + "AI 点数。如需立即继续使用" + (mod === "该模型" ? "该模型" : " " + mod) + "，请购买更多 AI 点数。");
      rest = rest.slice(mCredits[0].length);
    }
    const mRefresh = rest.match(/^Your plan['’]s baseline quota will refresh on (.+?)\.(?=\s|$)\s*/i);
    if (mRefresh) {
      parts.push("当前方案的基础配额将于 " + mRefresh[1].trim() + " 刷新。");
      rest = rest.slice(mRefresh[0].length);
    }
    const mOver = rest.match(/^To continue using (.+?) now, enable AI Credit overages\.(?=\s|$)\s*/i);
    if (mOver) {
      const mod = formatQuotaModelZh(mOver[1]);
      parts.push("如需立即继续使用" + (mod === "该模型" ? "该模型" : " " + mod) + "，请开启 AI 点数超额抵扣。");
      rest = rest.slice(mOver[0].length);
    }
    if (parts.length === 0) return null;

    rest = rest.trim();
    if (rest) {
      const exactRest = DICT[rest] || (rest.endsWith(".") ? DICT[rest.slice(0, -1)] : undefined);
      if (typeof exactRest === "string") {
        parts.push(exactRest.endsWith("。") ? exactRest : exactRest + "。");
      } else {
        const mUp = rest.match(/^You can upgrade to a (higher )?Google AI (Ultra|Pro) plan to receive (higher|the highest) rate limits\.?$/i);
        if (mUp) {
          const higherPrefix = mUp[1] ? "更高的 " : "";
          const limitDesc = mUp[3].toLowerCase() === "the highest" ? "最高速率配额" : "更高的配额速率限制";
          parts.push("您可以升级到" + higherPrefix + "Google AI " + mUp[2] + " 方案以获得" + limitDesc + "。");
        } else {
          parts.push(rest);
        }
      }
    }
    return parts.join("");
  }

  function translateExact(value, contextEl) {
    if (!value) return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    if (trimmed === "Type") {
      if (/\s$/.test(value)) return value.replace(trimmed, "输入");
      return value.replace(trimmed, DICT[trimmed] || "类型");
    }
    const baseDict = lookupDict(trimmed);
    if (typeof baseDict === "string") {
      const resolved = resolveContextualTranslation(trimmed, contextEl, baseDict);
      return value.replace(trimmed, () => resolved);
    }
    let approvalMatch = trimmed.match(/^Thought for (\d+)s$/);
    if (approvalMatch) return value.replace(trimmed, `思考了 ${approvalMatch[1]} 秒`);
    approvalMatch = trimmed.match(/^Thought for (\d+)m$/);
    if (approvalMatch) return value.replace(trimmed, `思考了 ${approvalMatch[1]} 分钟`);
    approvalMatch = trimmed.match(/^Thought for (\d+)ms$/);
    if (approvalMatch) return value.replace(trimmed, `思考了 ${approvalMatch[1]} 毫秒`);
    approvalMatch = trimmed.match(/^Worked for (\d+)ms$/);
    if (approvalMatch) return value.replace(trimmed, `工作了 ${approvalMatch[1]} 毫秒`);
    approvalMatch = trimmed.match(/^Worked for (\d+)s$/);
    if (approvalMatch) return value.replace(trimmed, `工作了 ${approvalMatch[1]} 秒`);
    approvalMatch = trimmed.match(/^Worked for (\d+)m$/);
    if (approvalMatch) return value.replace(trimmed, `工作了 ${approvalMatch[1]} 分钟`);
    approvalMatch = trimmed.match(/^Worked for (\d+)h$/);
    if (approvalMatch) return value.replace(trimmed, `工作了 ${approvalMatch[1]} 小时`);
    approvalMatch = trimmed.match(/^Worked for (\d+)d$/);
    if (approvalMatch) return value.replace(trimmed, `工作了 ${approvalMatch[1]} 天`);
    approvalMatch = trimmed.match(/^(\d+) agents? running$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个智能体运行中`);
    approvalMatch = trimmed.match(/^Exploring (\d+) files?, (\d+) tasks?, running (\d+) commands?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 个文件、${approvalMatch[2]} 个任务，运行 ${approvalMatch[3]} 条命令`);
    approvalMatch = trimmed.match(/^Exploring (\d+) files?, running (\d+) commands?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 个文件，运行 ${approvalMatch[2]} 条命令`);
    approvalMatch = trimmed.match(/^Exploring (\d+) actions?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 个操作`);
    approvalMatch = trimmed.match(/^Exploring (\d+) tasks?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 个任务`);
    approvalMatch = trimmed.match(/^Exploring (\d+) files?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 个文件`);
    approvalMatch = trimmed.match(/^Exploring (\d+) commands?$/);
    if (approvalMatch) return value.replace(trimmed, `正在探索 ${approvalMatch[1]} 条命令`);
    approvalMatch = trimmed.match(/^Killed (\d+) subagents?$/);
    if (approvalMatch) return value.replace(trimmed, `已终止 ${approvalMatch[1]} 个子智能体`);
    approvalMatch = trimmed.match(/^Spawned (\d+) subagents?$/);
    if (approvalMatch) return value.replace(trimmed, `已启动 ${approvalMatch[1]} 个子智能体`);
    approvalMatch = trimmed.match(/^Stopped (\d+) subagents?$/);
    if (approvalMatch) return value.replace(trimmed, `已停止 ${approvalMatch[1]} 个子智能体`);
    approvalMatch = trimmed.match(/^Started (\d+) subagents?$/);
    if (approvalMatch) return value.replace(trimmed, `已启动 ${approvalMatch[1]} 个子智能体`);
    approvalMatch = trimmed.match(/^Terminated (\d+) subagents?$/);
    if (approvalMatch) return value.replace(trimmed, `已终止 ${approvalMatch[1]} 个子智能体`);
    approvalMatch = trimmed.match(/^(\d+) subagents? running$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个子智能体运行中`);
    approvalMatch = trimmed.match(/^(\d+) subagents? completed$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个子智能体已完成`);
    approvalMatch = trimmed.match(/^(\d+) subagents? failed$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个子智能体已失败`);
    approvalMatch = trimmed.match(/^(\d+) actions? running$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个操作运行中`);
    approvalMatch = trimmed.match(/^(\d+) actions? completed$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个操作已完成`);
    let msgFromMatch = trimmed.match(/^Message from (.+)$/);
    if (msgFromMatch) return value.replace(trimmed, `来自 ${msgFromMatch[1]} 的消息`);
    let errFromMatch = trimmed.match(/^Error from (.+)$/);
    if (errFromMatch) return value.replace(trimmed, `来自 ${errFromMatch[1]} 的错误`);
    let taskFromMatch = trimmed.match(/^Task from (.+)$/);
    if (taskFromMatch) return value.replace(trimmed, `来自 ${taskFromMatch[1]} 的任务`);
    let respFromMatch = trimmed.match(/^Response from (.+)$/);
    if (respFromMatch) return value.replace(trimmed, `来自 ${respFromMatch[1]} 的回复`);
    let resFromMatch = trimmed.match(/^Result from (.+)$/);
    if (resFromMatch) return value.replace(trimmed, `来自 ${resFromMatch[1]} 的结果`);
    let startedNamedMatch = trimmed.match(/^Started\s+(?!from\b|during\b)(.+)$/);
    if (startedNamedMatch) return value.replace(trimmed, () => `已启动 ${startedNamedMatch[1]}`);
    let runningNamedMatch = trimmed.match(/^Running\s+(?!commands?\b|processes\b|for\b|\(Dev\b)(.+)$/);
    if (runningNamedMatch) return value.replace(trimmed, () => `正在运行 ${runningNamedMatch[1]}`);
    let exitedCodeMatch = trimmed.match(/^(.*?)\s*·\s*Exited with code (-?\d+)$/);
    if (exitedCodeMatch) {
      const prefix = exitedCodeMatch[1].trim();
      return value.replace(trimmed, () => (prefix ? `${prefix} · 退出码 ${exitedCodeMatch[2]}` : `· 退出码 ${exitedCodeMatch[2]}`));
    }
    let exitedOnlyMatch = trimmed.match(/^Exited with code (-?\d+)$/);
    if (exitedOnlyMatch) return value.replace(trimmed, () => `退出码 ${exitedOnlyMatch[1]}`);
    let usingBrowserMatch = trimmed.match(/^Using browser\s*·\s*(.+)$/i);
    if (usingBrowserMatch) {
      const sub = usingBrowserMatch[1].trim();
      const subZh = lookupDict(sub) || translateExact(sub, contextEl) || sub;
      return value.replace(trimmed, () => `正在使用浏览器 · ${subZh}`);
    }
    let usingCompSecOnly = trimmed.match(/^Using computer\s*\((\d+)s\)$/i);
    if (usingCompSecOnly) return value.replace(trimmed, () => `正在使用电脑 (${usingCompSecOnly[1]}秒)`);
    let usingCompMatch = trimmed.match(/^Using computer\s*·\s*(.+)$/i);
    if (usingCompMatch) {
      const sub = usingCompMatch[1]
        .trim()
        .replace(/^Thinking\s*\((\d+)s\)(?:…|\.\.\.)$/i, "正在思考 ($1秒)…")
        .replace(/^(.*?\s*·\s*)Thinking\s*\((\d+)s\)(?:…|\.\.\.)$/i, "$1正在思考 ($2秒)…")
        .replace(/^Thinking(?:…|\.\.\.)$/i, "正在思考…")
        .replace(/^(.*?\s*·\s*)Thinking(?:…|\.\.\.)$/i, "$1正在思考…")
        .replace(/\((\d+)s\)$/, "($1秒)");
      const subZh = lookupDict(sub) || sub;
      return value.replace(trimmed, () => `正在使用电脑 · ${subZh}`);
    }
    const reEphemeralSummary =
      /^(Explored(?:\s+(?:\d+\s+)?(?:files?|artifacts?)(?:\s+and\s+(?:\d+\s+)?(?:files?|artifacts?))?)?|Ran\s+(?:\d+\s+)?commands?|Edited(?:\s+(?:\d+\s+)?(?:files?|artifacts?)(?:\s+and\s+(?:\d+\s+)?(?:files?|artifacts?))?)?)(?:,\s*(explored(?:\s+(?:\d+\s+)?(?:files?|artifacts?)(?:\s+and\s+(?:\d+\s+)?(?:files?|artifacts?))?)?|ran\s+(?:\d+\s+)?commands?|edited(?:\s+(?:\d+\s+)?(?:files?|artifacts?)(?:\s+and\s+(?:\d+\s+)?(?:files?|artifacts?))?)?))*$/i;
    if (reEphemeralSummary.test(trimmed)) {
      const clauseMap = {
        explored: "已探索",
        "explored file": "已探索文件",
        "explored files": "已探索文件",
        "explored artifact": "已探索产物",
        "explored artifacts": "已探索产物",
        "explored file and artifact": "已探索文件与产物",
        "explored files and artifact": "已探索文件与产物",
        "explored file and artifacts": "已探索文件与产物",
        "explored files and artifacts": "已探索文件与产物",
        "ran command": "已运行命令",
        "ran commands": "已运行命令",
        edited: "已编辑",
        "edited file": "已编辑文件",
        "edited files": "已编辑文件",
        "edited artifact": "已编辑产物",
        "edited artifacts": "已编辑产物",
        "edited file and artifact": "已编辑文件与产物",
        "edited files and artifact": "已编辑文件与产物",
        "edited file and artifacts": "已编辑文件与产物",
        "edited files and artifacts": "已编辑文件与产物"
      };
      const vMap = { explored: "已探索", edited: "已编辑", ran: "已运行" };
      const nMap = { file: "个文件", files: "个文件", artifact: "个产物", artifacts: "个产物", command: "条命令", commands: "条命令" };
      const translatedSummary = trimmed
        .split(/,\s*/)
        .map((part) => {
          const low = part.trim().toLowerCase();
          if (clauseMap[low]) return clauseMap[low];
          const mCount = low.match(/^(explored|edited|ran)\s+(\d+)\s+(files?|artifacts?|commands?)$/);
          if (mCount) return `${vMap[mCount[1]]} ${mCount[2]} ${nMap[mCount[3]]}`;
          const mBoth = low.match(/^(explored|edited)\s+(\d+)\s+(files?|artifacts?)\s+and\s+(\d+)\s+(files?|artifacts?)$/);
          if (mBoth) return `${vMap[mBoth[1]]} ${mBoth[2]} ${nMap[mBoth[3]]}和 ${mBoth[4]} ${nMap[mBoth[5]]}`;
          return part.trim();
        })
        .join("、");
      return value.replace(trimmed, () => translatedSummary);
    }
    let quotaErrMatch = trimmed.match(/^Individual quota reached\.\s*Please upgrade your subscription to increase your limits\.\s*Resets in (.+?)\.?$/i);
    if (quotaErrMatch) return value.replace(trimmed, `已达到个人额度上限。请升级订阅以提升额度限制。将在 ${translateDuration(quotaErrMatch[1])}后重置。`);
    quotaErrMatch = trimmed.match(/^Individual quota reached\.\s*Resets in (.+?)\.?$/i);
    if (quotaErrMatch) return value.replace(trimmed, `已达到个人额度上限。将在 ${translateDuration(quotaErrMatch[1])}后重置。`);
    approvalMatch = trimmed.match(/^Run\s+([A-Za-z0-9_.-]+(?:\s+[A-Za-z0-9_.-]+)*|[a-z]+:[^\s]+)$/s);
    if (approvalMatch && !trimmed.startsWith("Run all commands")) return value.replace(trimmed, `运行 ${approvalMatch[1]}`);
    approvalMatch = trimmed.match(/^Yes, and always allow '(.+)' in this conversation$/s);
    if (approvalMatch) return value.replace(trimmed, `是，并在本次对话中始终允许“${approvalMatch[1]}”`);
    approvalMatch = trimmed.match(/^Yes, and always allow '(.+)' in this project$/s);
    if (approvalMatch) return value.replace(trimmed, `是，并在当前项目中始终允许“${approvalMatch[1]}”`);
    approvalMatch = trimmed.match(/^Yes, and always allow '(.+)' when not in a project$/s);
    if (approvalMatch) return value.replace(trimmed, `是，并在不属于项目时始终允许“${approvalMatch[1]}”`);
    approvalMatch = trimmed.match(/^Yes, and always allow '(.+)'$/s);
    if (approvalMatch) return value.replace(trimmed, `是，始终允许“${approvalMatch[1]}”`);
    approvalMatch = trimmed.match(/^Yes, allow (.+?) in this conversation$/s);
    if (approvalMatch) return value.replace(trimmed, `是，在本次对话中允许 ${approvalMatch[1]}`);
    approvalMatch = trimmed.match(/^Yes, allow (.+?) in this project$/s);
    if (approvalMatch) return value.replace(trimmed, `是，在当前项目中允许 ${approvalMatch[1]}`);
    approvalMatch = trimmed.match(/^Yes, always allow (.+)$/s);
    if (approvalMatch) return value.replace(trimmed, `是，始终允许 ${approvalMatch[1]}`);
    let readingMatch = trimmed.match(/^Reading\s+([A-Za-z0-9_.-]+(?:\s+[A-Za-z0-9_.-]+)*|[a-z]+:[^\s]+)$/);
    if (readingMatch) return value.replace(trimmed, `正在读取 ${readingMatch[1]}`);
    let allowQuestionMatch = trimmed.match(/^Allow (.+?)\?$/);
    if (allowQuestionMatch) return value.replace(trimmed, `允许 ${allowQuestionMatch[1]} 吗？`);
    approvalMatch = trimmed.match(/^(\d+) files? changed$/);
    if (approvalMatch) return value.replace(trimmed, `${approvalMatch[1]} 个文件已更改`);
    approvalMatch = trimmed.match(/^Media \(Today (.+)\)$/);
    if (approvalMatch) return value.replace(trimmed, `媒体（今天 ${approvalMatch[1]}）`);
    let modMatch = trimmed.match(/^Modified in (.+)$/);
    if (modMatch) return value.replace(trimmed, `已在 ${modMatch[1]} 中修改`);
    let hitMatch = trimmed.match(/^You have hit your (.+?) limit, so the (.+?) limit does not currently apply\. Your (.+?) limit will refresh in (.+)\.$/i);
    if (hitMatch) {
      return value.replace(
        trimmed,
        `您已达到 ${translateLimitName(hitMatch[1])}额度上限，因此${translateLimitName(hitMatch[2])}额度当前不适用。您的 ${translateLimitName(hitMatch[3])}额度将在 ${translateDuration(hitMatch[4])}后刷新。`
      );
    }
    hitMatch = trimmed.match(/^You have hit your (.+?) limit, it will refresh in (.+?)\. If on a supported paid plan, you can use AI credits in the interim\.$/i);
    if (hitMatch) {
      return value.replace(
        trimmed,
        `您已达到 ${translateLimitName(hitMatch[1])}额度上限，将在 ${translateDuration(hitMatch[2])}后刷新。如果使用受支持的付费方案，期间可以使用 AI 点数。`
      );
    }
    hitMatch = trimmed.match(/^You have hit your (.+?) limit, it will refresh in (.+)\.$/i);
    if (hitMatch) {
      return value.replace(
        trimmed,
        `您已达到 ${translateLimitName(hitMatch[1])}额度上限，将在 ${translateDuration(hitMatch[2])}后刷新。`
      );
    }
    let baselineMatch = trimmed.match(/^Your plan's baseline quota will refresh on (.+?)\. To continue using this model now, enable AI Credit overages\.$/i);
    if (baselineMatch) {
      return value.replace(
        trimmed,
        `您方案的基础额度将在 ${translateDate(baselineMatch[1]) || baselineMatch[1]} 刷新。若要立即继续使用此模型，请开启使用 AI 超额点数。`
      );
    }
    baselineMatch = trimmed.match(/^Your plan's baseline quota will refresh on (.+?)\.$/i);
    if (baselineMatch) {
      return value.replace(
        trimmed,
        `您方案的基础额度将在 ${translateDate(baselineMatch[1]) || baselineMatch[1]} 刷新。`
      );
    }
    let quotaMatch = trimmed.match(/^You have used some of your weekly limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您已使用部分每周额度，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    quotaMatch = trimmed.match(/^You have used all of your weekly limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您的每周额度已用尽，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    quotaMatch = trimmed.match(/^You have used some of your (?:5-hour|five hour) limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您已使用部分 5 小时额度，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    quotaMatch = trimmed.match(/^You have used all of your (?:5-hour|five hour) limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您的 5 小时额度已用尽，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    quotaMatch = trimmed.match(/^You have used some of your daily limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您已使用部分每日额度，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    quotaMatch = trimmed.match(/^You have used all of your daily limit, it will fully refresh in (.+)\.$/i);
    if (quotaMatch) return value.replace(trimmed, `您的每日额度已用尽，将在 ${translateDuration(quotaMatch[1])}后完全刷新。`);
    let policyMatch = trimmed.match(/^Controls the actions the agent can take(?:\. Modified in (.+))?\.$/);
    if (policyMatch) return value.replace(trimmed, policyMatch[1] ? `控制智能体可执行的操作。已在 ${policyMatch[1]} 中修改` : "控制智能体可执行的操作。");
    policyMatch = trimmed.match(/^Whether the agent asks you to review its documents(?:\. Modified in (.+))?\.$/);
    if (policyMatch) return value.replace(trimmed, policyMatch[1] ? `智能体在生成文档时是否请求您进行审查。已在 ${policyMatch[1]} 中修改` : "智能体在生成文档时是否请求您进行审查。");
    let learnMatch = trimmed.match(/^Learn more(?::\s*|\s+about\s+)(.+)$/i);
    if (learnMatch) {
      const target = learnMatch[1].trim();
      const targetTrans = translateExact(target) || dictionary[target] || extraDictionary[target] || target;
      return value.replace(trimmed, `了解更多：${targetTrans}`);
    }
    let creditsMatch = trimmed.match(/^Available AI Credits:\s*(.+)$/i);
    if (creditsMatch) return value.replace(trimmed, `可用 AI 点数：${creditsMatch[1]}`);
    let convCountMatch = trimmed.match(/^(\d+)\s+active\s+conversations?$/i);
    if (convCountMatch) return value.replace(trimmed, `${convCountMatch[1]} 个活跃对话`);
    convCountMatch = trimmed.match(/^(\d+)\s+archived\s+conversations?$/i);
    if (convCountMatch) return value.replace(trimmed, `${convCountMatch[1]} 个归档对话`);
    convCountMatch = trimmed.match(/^(\d+)\s+active\s+conversations?\s+and\s+(\d+)\s+archived\s+conversations?$/i);
    if (convCountMatch) return value.replace(trimmed, `${convCountMatch[1]} 个活跃对话与 ${convCountMatch[2]} 个归档对话`);
    let deleteMatch = trimmed.match(/^Permanently delete\s+(.+?)\s+including\s+(\d+)\s+active\s+conversations?\.?$/i);
    if (deleteMatch) return value.replace(trimmed, `永久删除 ${deleteMatch[1]}，包括 ${deleteMatch[2]} 个活跃对话。`);
    deleteMatch = trimmed.match(/^Permanently delete\s+(.+?)\s+including\s+(\d+)\s+archived\s+conversations?\.?$/i);
    if (deleteMatch) return value.replace(trimmed, `永久删除 ${deleteMatch[1]}，包括 ${deleteMatch[2]} 个归档对话。`);
    deleteMatch = trimmed.match(/^Permanently delete\s+(.+?)\s+including\s+(\d+)\s+active\s+conversations?\s+and\s+(\d+)\s+archived\s+conversations?\.?$/i);
    if (deleteMatch) return value.replace(trimmed, `永久删除 ${deleteMatch[1]}，包括 ${deleteMatch[2]} 个活跃对话与 ${deleteMatch[3]} 个归档对话。`);
    deleteMatch = trimmed.match(/^Permanently delete\s+(.+?)\.?$/i);
    if (deleteMatch) return value.replace(trimmed, `永久删除 ${deleteMatch[1]}。`);
    let workingInMatch = trimmed.match(/^when working\s+(in these conversations|in this project)\.?$/i);
    if (workingInMatch) {
      const isConv = workingInMatch[1].toLowerCase().includes("conversation");
      return value.replace(trimmed, isConv ? "（在此类对话中）。" : "（在此项目中）。");
    }
    let manageMatch = trimmed.match(/^Manage\s+(project|workspace)\s+(folders|resources),\s*agent settings,\s*and permissions\.?$/i);
    if (manageMatch) {
      const isProj = manageMatch[1].toLowerCase() === "project";
      const isRes = manageMatch[2].toLowerCase() === "resources";
      const scope = isProj ? "项目" : "工作区";
      const item = isRes ? "资源" : "文件夹";
      return value.replace(trimmed, `管理${scope}${item}、智能体设置及权限。`);
    }
    let alsoIncludesMatch = trimmed.match(/^还会应用\s+全局权限\s+when working\s+(in this project|in these conversations)\.?$/i);
    if (alsoIncludesMatch) {
      const isProj = alsoIncludesMatch[1].toLowerCase().includes("project");
      return value.replace(trimmed, `还会应用 全局权限 ${isProj ? "（在此项目中）。" : "（在此类对话中）。"}`);
    }
    let workingMatch = trimmed.match(/^when working\s+(in this project|in these conversations)\.?$/i);
    if (workingMatch) {
      const isProj = workingMatch[1].toLowerCase().includes("project");
      return value.replace(trimmed, isProj ? "（在此项目中）。" : "（在此类对话中）。");
    }
    let earlierStepMatch = trimmed.match(/^Show\s+(\d+)\s+earlier\s+steps?$/i);
    if (earlierStepMatch) return value.replace(trimmed, `显示较早的 ${earlierStepMatch[1]} 个步骤`);
    let seekBackMatch = trimmed.match(/^Back\s+(\d+)s\s*\(←\)$/i);
    if (seekBackMatch) return value.replace(trimmed, `快退 ${seekBackMatch[1]} 秒 (←)`);
    let seekFwdMatch = trimmed.match(/^Forward\s+(\d+)s\s*\(→\)$/i);
    if (seekFwdMatch) return value.replace(trimmed, `快进 ${seekFwdMatch[1]} 秒 (→)`);
    let navTimeoutMatch = trimmed.match(/^Navigation timeout of\s+(\d+)ms\s+exceeded$/i);
    if (navTimeoutMatch) return value.replace(trimmed, `导航超时（超过 ${navTimeoutMatch[1]} 毫秒）`);
    if (trimmed.startsWith("A high-risk mode that disables all safety barriers")) {
      return value.replace(trimmed, "一种高风险模式，会禁用所有安全防护措施。智能体将拥有完全的系统访问权限，自动执行所有终端命令，并在无需审查提示的情况下读取或写入所有本地文件。");
    }
    if (trimmed.startsWith("A low-risk mode that requires manual review")) {
      return value.replace(trimmed, "一种低风险模式，所有终端命令及工作文件夹以外的文件访问都需要手动审查。");
    }
    if (trimmed.startsWith("A mode where all terminal commands require review")) {
      return value.replace(trimmed, "一种所有终端命令都需要审查的模式。智能体可以读写电脑上的任意文件。");
    }
    if (trimmed.startsWith("This request was blocked by Gemini's filters")) {
      if (trimmed.includes("our policies here")) {
        return value.replace(trimmed, "此请求已被 Gemini 过滤器拦截。在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。请尝试换种方式描述您的提示词。您可以发送反馈或在此处了解有关我们政策的更多信息。");
      }
      if (trimmed.endsWith("You can")) {
        return value.replace(trimmed, "此请求已被 Gemini 过滤器拦截。在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。请尝试换种方式描述您的提示词。您可以");
      }
      return value.replace(trimmed, "此请求已被 Gemini 过滤器拦截。在进行安全相关的代码编写、安全测试或生物学相关查询时可能会误触发。请尝试换种方式描述您的提示词。");
    }
    let modelGroupMatch = trimmed.match(/^Models within this group:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此分组包含的模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^Models in this group:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此分组包含的模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^Models included:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `包含的模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^Models within this tier:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此层级包含的模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^Models included in this (?:group|quota|tier):\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此分组包含的模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^This quota applies to the following models:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此额度适用于以下模型：${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^This limit applies to the following models:\s*(.+)$/i);
    if (modelGroupMatch) return value.replace(trimmed, `此限制适用于以下模型：${modelGroupMatch[1]}`);
    let reqMatch = trimmed.match(/^Requests remaining:\s*(\d+)$/i);
    if (reqMatch) return value.replace(trimmed, `剩余请求次数：${reqMatch[1]}`);
    let tokMatch = trimmed.match(/^Tokens remaining:\s*(\d+)$/i);
    if (tokMatch) return value.replace(trimmed, `剩余 Token 数：${tokMatch[1]}`);
    let planMatch = trimmed.match(/^Your Plan:\s*(.+)$/i);
    if (planMatch) return value.replace(trimmed, `当前方案：${planMatch[1]}`);
    let availPlanMatch = trimmed.match(/^(.+?)\s+is currently available to\s+(.+?)\s+plan subscribers\.$/i);
    if (availPlanMatch) return value.replace(trimmed, `${availPlanMatch[1]} 目前仅向 ${availPlanMatch[2]} 方案订阅用户开放。`);
    let clearSiteMatch = trimmed.match(/^Clearing cookies and site data for\s+(.+?)\s+may sign you out of this site\.$/i);
    if (clearSiteMatch) return value.replace(trimmed, `清除 ${clearSiteMatch[1]} 的 Cookie 和网站数据可能会使您退出该网站的登录状态。`);
    let weeklyLimitMatch = trimmed.match(/^(.+?)\s+Weekly Limit$/i);
    if (weeklyLimitMatch) return value.replace(trimmed, `${weeklyLimitMatch[1]} 每周额度`);
    let fiveHourLimitMatch = trimmed.match(/^(.+?)\s+Five Hour Limit$/i);
    if (fiveHourLimitMatch) return value.replace(trimmed, `${fiveHourLimitMatch[1]} 五小时额度`);
    let modelEffortMatch = trimmed.match(/^((?:Gemini|Claude|GPT)[^\n]*?)\s+(\((?:Minimal|Low|Medium|High|XHigh|Extra High|Max|Orchestrator)\)|Minimal|Low|Medium|High|Extra High)$/);
    if (modelEffortMatch) {
      const effortMap = {
        "Minimal": "极低", "Low": "低", "Medium": "中等", "High": "高", "Extra High": "超高",
        "(Minimal)": "(极低)", "(Low)": "(低)", "(Medium)": "(中等)", "(High)": "(高)",
        "(XHigh)": "(超高)", "(Extra High)": "(超高)", "(Max)": "(最高)", "(Orchestrator)": "(编排器)"
      };
      return value.replace(trimmed, `${modelEffortMatch[1]} ${effortMap[modelEffortMatch[2]]}`);
    }
    let resetsEveryMatch = trimmed.match(/^Resets every\s+(.+)$/i);
    if (resetsEveryMatch) return value.replace(trimmed, `每 ${translateDuration(resetsEveryMatch[1])}重置`);
    let resetsInMatch = trimmed.match(/^Resets in\s+(.+)$/i);
    if (resetsInMatch) return value.replace(trimmed, `将在 ${translateDuration(resetsInMatch[1])}后重置`);
    let refreshesInMatch = trimmed.match(/^Refreshes in\s+(.+)$/i);
    if (refreshesInMatch) return value.replace(trimmed, `将在 ${translateDuration(refreshesInMatch[1])}后刷新`);
    let fullyRefreshesInMatch = trimmed.match(/^Fully refreshes in\s+(.+)$/i);
    if (fullyRefreshesInMatch) return value.replace(trimmed, `将在 ${translateDuration(fullyRefreshesInMatch[1])}后完全刷新`);
    let shortcutMatch = trimmed.match(/^((?:(?:Ctrl|Alt|Cmd|Option|Shift|Enter|\+)\s*)+)\s+(Queues after the turn|Sends immediately|On empty prompt,\s*sends next in queue)$/i);
    if (shortcutMatch) {
      const key = shortcutMatch[1].trim();
      const action = shortcutMatch[2].trim().toLowerCase();
      let actionZh = "立即发送";
      if (action.includes("queues after the turn")) actionZh = "当前轮次结束后排队";
      else if (action.includes("on empty prompt")) actionZh = "提示词为空时，发送队列中的下一条";
      return value.replace(trimmed, `${key} ${actionZh}`);
    }
    let pressMatch = trimmed.match(/^Press\s+([A-Za-z0-9+]+)\s+to\s+(.+)$/i);
    if (pressMatch) {
      const key = pressMatch[1];
      const act = pressMatch[2].toLowerCase();
      let actZh = act;
      if (act === "send") actZh = "发送";
      else if (act === "cancel") actZh = "取消";
      else if (act === "close") actZh = "关闭";
      else if (act === "select") actZh = "选择";
      else if (act === "continue") actZh = "继续";
      return value.replace(trimmed, `按 ${key} ${actZh}`);
    }
    let keyToMatch = trimmed.match(/^([A-Za-z0-9+]+)\s+to\s+(.+)$/i);
    if (keyToMatch && ["Enter", "Tab", "Esc", "Shift+Enter", "Ctrl+Enter", "Cmd+Enter", "Alt+Enter"].includes(keyToMatch[1])) {
      const key = keyToMatch[1];
      const act = keyToMatch[2].toLowerCase();
      let actZh = act;
      if (act === "send") actZh = "发送";
      else if (act === "new line" || act === "insert new line") actZh = "换行";
      else if (act === "complete") actZh = "补全";
      else if (act === "cancel") actZh = "取消";
      else if (act === "close") actZh = "关闭";
      else if (act === "select") actZh = "选择";
      return value.replace(trimmed, `${key} ${actZh}`);
    }
    if (trimmed === "**STOP AND VERIFY**:") {
      return value.replace(trimmed, "**停止并确认**：");
    }
    if (trimmed.startsWith("**STOP AND VERIFY**:")) {
      return value.replace(trimmed, "**停止并确认**：运行任何可能造成不可逆数据丢失的命令或工具前，必须先获得用户明确同意。如有疑问，应先询问，避免误删生产数据或关键项目资产。适用于 SQL 删除或清空操作、生产环境云存储删除，以及云项目、数据库资源、密钥或 KMS 密钥等基础设施删除操作。");
    }
    if (trimmed.startsWith("Before running any command or tool that results in irreversible data loss")) {
      return value.replace(trimmed, "运行任何可能造成不可逆数据丢失的命令或工具前，必须先获得用户明确同意。如有疑问，应先询问，避免误删生产数据或关键项目资产。适用于 SQL 删除或清空操作、生产环境云存储删除，以及云项目、数据库资源、密钥或 KMS 密钥等基础设施删除操作。");
    }
    if (trimmed.startsWith("Ensures proper Python dependency management")) {
      return value.replace(trimmed, "确保正确管理 Python 依赖，避免全局运行 `pip install`，并遵循项目专用工具。适用于安装或修改 Python 包、创建 Python 项目或 Notebook、使用第三方库，以及运行 Python 脚本前确认正确虚拟环境等场景。");
    }
    if (trimmed.startsWith("CRITICAL RULE: You MUST use this skill whenever the task involves any machine learning tasks or data analysis")) {
      return value.replace(trimmed, "重要规则：任务涉及机器学习或数据分析时必须使用此技能，包括聚类、分类、回归、时间序列预测、统计检验、模型比较及 SQL/BigQuery ML 数据分析。若需要 SQL 方案，本技能负责分析步骤，SQL 语法交由 `bigquery` 技能处理。");
    }
    if (trimmed.startsWith("This skill guides the use of Jupyter notebooks for data analysis")) {
      return value.replace(trimmed, "指导使用 Jupyter Notebook 进行数据分析、探索和可视化，尤其适用于 BigQuery。内容包括单元格执行与验证、依赖安装、Notebook 结构、数据清理、绘图、BigQuery SQL 和机器学习工作流；创建或编辑 `.ipynb`、执行 Notebook 或在其中查询 BigQuery 时使用。");
    }
    if (trimmed.startsWith("Use this to fix and re-install agent skills that have failed installation")) {
      return value.replace(trimmed, "用于修复并重新安装失败的智能体技能；修复完成后，可在必要上下文和权限下精确更新 `manifest.json`。");
    }
    if (trimmed.startsWith("Use these skills when you need to explore the database structure, discover schema objects like tables and graphs")) {
      return value.replace(trimmed, "需要探索数据库结构、发现表和图等架构对象，或执行自定义 SQL 查询处理数据时使用这些技能。");
    }
    if (trimmed.startsWith("Interactive guide to design and create a scheduled background automation")) {
      return value.replace(trimmed, "交互式引导设计并创建定时后台自动化任务（如定时汇总邮件、每周待办等）。");
    }
    if (trimmed.startsWith("How to render rich interactive HTML widgets inline in the chat")) {
      return value.replace(trimmed, "在对话内或独立工件中渲染丰富的交互式 HTML 微件、图表、数据可视化与教育引导。");
    }
    if (trimmed.startsWith("Automatically migrate legacy workflows to modern skills")) {
      return value.replace(trimmed, "自动将旧版工作流迁移为全局或工作区标准技能，安全归档旧工作流文件。");
    }
    if (trimmed.startsWith("Guidelines for interacting with GitHub; prompts user for permissions")) {
      return value.replace(trimmed, "与 GitHub 进行交互的操作规范；当命令因智能体环境限制而失败时向用户请求权限。");
    }
    if (trimmed.startsWith("How to write and run a dynamic workflow script with the `run_workflow` tool")) {
      return value.replace(trimmed, "编写并运行动态工作流脚本，通过 Python 脚本和 agent、parallel、pipeline、phase 等机制协调多个智能体协作。");
    }
    if (trimmed.startsWith("Manage and create plugins (namespaced packages containing skills")) {
      return value.replace(trimmed, "管理和创建插件（包含技能、智能体、规则、MCP 服务器及钩子的命名空间包，支持整体安装、启用与禁用）。");
    }
    if (trimmed.startsWith("Forces the laziest solution that actually works")) {
      return value.replace(trimmed, "采用极简、高效、无冗余的资深工程师方案，优先运用标准库与平台原生能力，拒绝过度工程化。");
    }
    if (trimmed.startsWith("Whole-repo audit for over-engineering")) {
      return value.replace(trimmed, "对整个代码库进行过度工程化审计，列出可删除、简化或用标准库/原生功能替代的建议清单。");
    }
    if (trimmed.startsWith("Harvest every `ponytail:` comment in the codebase")) {
      return value.replace(trimmed, "汇总代码库中的待办与技术债务注释（ponytail 注释），生成跟踪清单。");
    }
    if (trimmed.startsWith("Show ponytail's measured impact as a compact scoreboard")) {
      return value.replace(trimmed, "以精简记分板形式展示精简方案带来的代码减少量、成本节约与速度提升收益。");
    }
    if (trimmed.startsWith("Quick-reference card for all ponytail modes")) {
      return value.replace(trimmed, "精简模式所有指令、技能与使用方式的快速参考指南卡片。");
    }
    if (trimmed.startsWith("Code review focused exclusively on over-engineering")) {
      return value.replace(trimmed, "专注于审查过度工程化并查找可删除项，指出重复造轮子、多余依赖与无用抽象。");
    }
    if (trimmed.startsWith("Build, package, run, and debug UI extensions for Antigravity")) {
      return value.replace(trimmed, "为 Antigravity 构建、打包、运行和调试 UI 扩展（在侧边面板渲染并通过 Node.js Sidecar SDK 提供服务的交互式 Web 面板）。");
    }
    if (trimmed.startsWith("Discovers UI plugin panels relevant to the current user task")) {
      return value.replace(trimmed, "发现与当前任务相关的 UI 插件面板，并在对话中提供一键在侧边面板打开/切换的快捷入口。");
    }
    if (trimmed.startsWith("(Preview & Quota Heavy) Run a swarm:")) {
      return value.replace(trimmed, "（预览版 · 消耗较高额度）运行智能体集群：多个智能体在各自独立对话中并行处理同一任务，并通过共享消息板协作。");
    }
    if (trimmed.startsWith("ONLY for the native-swarm worker whose brief says it is the monitor")) {
      return value.replace(trimmed, "仅适用于任务简报中指定为监控者的原生集群工作智能体。定时检查整个集群是否停滞，并唤醒能够解除阻塞的成员。");
    }
    if (trimmed.startsWith("What the coordinator writes so the Swarm UI's Overview can show the swarm's goal")) {
      return value.replace(trimmed, "由协调者编写，用于在集群界面概览中展示集群目标、工作分组和截图时间线。请在向集群派发简报并添加首批工作智能体前加载此技能。");
    }
    if (trimmed.includes("[MCP Proxy] Socket connection error:")) {
      const translatedError = trimmed
        .replace("Error: [MCP Proxy] Socket connection error:", "错误：[MCP 代理] 套接字连接错误：")
        .replace("[MCP Proxy] Socket connection error:", "[MCP 代理] 套接字连接错误：")
        .replace("connection closed: calling", "连接已关闭；调用")
        .replace("client is closing", "客户端正在关闭");
      return value.replace(trimmed, translatedError);
    }
    let match = trimmed.match(/^(\d+)mo$/);
    if (match) return value.replace(trimmed, `${match[1]}个月`);
    match = trimmed.match(/^(\d+)d$/);
    if (match) return value.replace(trimmed, `${match[1]}天`);
    match = trimmed.match(/^(\d+)h$/);
    if (match) return value.replace(trimmed, `${match[1]}小时`);
    match = trimmed.match(/^(\d+)min$/);
    if (match) return value.replace(trimmed, `${match[1]}分钟`);
    match = trimmed.match(/^(\d+)m\s+(\d+)s$/);
    if (match) return value.replace(trimmed, `${match[1]}分 ${match[2]}秒`);
    match = trimmed.match(/^(\d+)s$/);
    if (match) return value.replace(trimmed, `${match[1]}秒`);
    match = trimmed.match(/^Select model, current: (.+)$/);
    if (match) return value.replace(trimmed, `选择模型，当前：${match[1]}`);
    match = trimmed.match(/^Show (\d+) breakdowns?$/);
    if (match) return value.replace(trimmed, `显示 ${match[1]} 项明细`);
    match = trimmed.match(/^Show (\d+) more\.\.\.$/);
    if (match) return value.replace(trimmed, `再显示 ${match[1]} 项……`);
    match = trimmed.match(/^(\d+(?:\.\d+)?)% of the customization budget is available\.$/);
    if (match) return value.replace(trimmed, `自定义内容预算还剩 ${match[1]}%。`);
    let noticeMatch = trimmed.match(/^(.+?)\s+is now available on paid Pro and Ultra plans\.\s*Third-party model access will no longer be available on your current plan starting on\s+(.+?)\.?$/i);
    if (noticeMatch) {
      return value.replace(
        trimmed,
        `${noticeMatch[1]} 现已在付费 Pro 和 Ultra 方案中提供。自 ${translateDate(noticeMatch[2]) || noticeMatch[2]} 起，您当前的方案将无法再使用第三方模型。`
      );
    }
    let removalMatch = trimmed.match(/^(.+?)\s+will be removed from Antigravity on\s+(.+?)\.?$/i);
    if (removalMatch) {
      return value.replace(
        trimmed,
        `${removalMatch[1]} 将于 ${translateDate(removalMatch[2]) || removalMatch[2]} 从 Antigravity 中下线。`
      );
    }
    let modelRecMatch = trimmed.match(/^Use (.+?)!\s*As a newer model,\s*it delivers more intelligence at (\d+x?) the speed for (\d+%) less cost than (.+?)\.?$/i);
    if (modelRecMatch) {
      return value.replace(
        trimmed,
        `请使用 ${modelRecMatch[1]}！作为更新的模型，它的智能程度更高，速度提升 ${modelRecMatch[2]}，且成本比 ${modelRecMatch[4]} 降低 ${modelRecMatch[3]}。`
      );
    }
    let updSitesMatch = trimmed.match(/^Updated (\d+) sites?(?:\.\s*No cookies found for (.+?) in Chrome)?\.$/i);
    if (updSitesMatch) {
      return value.replace(
        trimmed,
        () => updSitesMatch[2]
          ? `已更新 ${updSitesMatch[1]} 个网站。在 Chrome 中未找到 ${updSitesMatch[2]} 的 Cookie。`
          : `已更新 ${updSitesMatch[1]} 个网站。`
      );
    }
    let updatedMatch = trimmed.match(/^Updated\s+(.+)$/i);
    if (updatedMatch) return value.replace(trimmed, `已更新于 ${updatedMatch[1]}`);
    const quotaZh = translateQuotaExhaustedZh(trimmed);
    if (quotaZh) return value.replace(trimmed, () => quotaZh);
    let ariaMatch = trimmed.match(/^Branch, current:\s*(.*)$/i);
    if (ariaMatch) {
      const bName = ariaMatch[1].trim();
      return value.replace(trimmed, () => "分支，当前：" + (bName === "Select branch" ? "选择分支" : bName));
    }
    ariaMatch = trimmed.match(/^Select project(?:, current)?:\s*(.*)$/i);
    if (ariaMatch) {
      const pName = ariaMatch[1].trim();
      return value.replace(trimmed, () => "选择项目，当前：" + (/^no project$/i.test(pName) ? "未关联项目" : pName));
    }
    ariaMatch = trimmed.match(/^(?:Where the agent runs, current|Select location(?:, current)?):\s*(.*)$/i);
    if (ariaMatch) {
      const locName = ariaMatch[1].trim();
      const mappedLoc = locName === "This Computer" ? "本机" : locName === "Remote" ? "远程" : DICT[locName] || locName;
      return value.replace(trimmed, () => "智能体运行位置，当前：" + mappedLoc);
    }
    const lookupPerm = (s) => {
      if (s && s.toLowerCase() === "default") return "敏感确认 (Default)";
      return DICT[s] || DICT[s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()] || s;
    };
    ariaMatch = trimmed.match(/^(?:(?:Permission mode|Agent permissions preset)\s+selector(?:,\s*current)?|(?:Permission mode|Agent permissions preset),\s*current):\s*(.*)$/i);
    if (ariaMatch) {
      return value.replace(trimmed, () => "权限模式，当前：" + lookupPerm(ariaMatch[1].trim()));
    }
    ariaMatch = trimmed.match(/^(?:Permission mode|Agent permissions preset):\s*([^,(]+?)(?:\s*(?:,\s*(.+?)|\(([^)]+)\)))?$/i);
    if (ariaMatch) {
      const pMode = ariaMatch[1].trim();
      const rawNote = (ariaMatch[2] || ariaMatch[3] || "").trim();
      if (!rawNote) return value.replace(trimmed, () => "权限模式：" + lookupPerm(pMode));
      const mappedNote = rawNote.toLowerCase() === "cannot be changed mid-conversation"
        ? "会话中途无法更改"
        : DICT[rawNote] || translateExact(rawNote, contextEl) || rawNote;
      return value.replace(trimmed, () => "权限模式：" + lookupPerm(pMode) + "（" + mappedNote + "）");
    }
    ariaMatch = trimmed.match(/^(?:Conversation turn\s+(\d+)\s+by\s+(User|Agent|Assistant)|Turn\s+(\d+)\s+of\s+(\d+))$/i);
    if (ariaMatch) {
      if (ariaMatch[3] && ariaMatch[4]) return value.replace(trimmed, `第 ${ariaMatch[3]} / ${ariaMatch[4]} 轮对话`);
      const roleZh = ariaMatch[2].toLowerCase() === "user" ? "用户" : "智能体";
      return value.replace(trimmed, `第 ${ariaMatch[1]} 轮对话（${roleZh}）`);
    }
    ariaMatch = trimmed.match(/^(?:Load\s+(\d+)\s+older\s+turns?.*|Load older messages,\s*showing\s+(\d+)\s+of\s+(\d+))$/i);
    if (ariaMatch) {
      if (ariaMatch[2] && ariaMatch[3]) return value.replace(trimmed, `加载更早的消息（当前显示 ${ariaMatch[2]} / ${ariaMatch[3]}）`);
      return value.replace(trimmed, `加载更早的 ${ariaMatch[1]} 轮对话`);
    }
    let feedbackAsMatch = trimmed.match(/^Send feedback as (.+)$/i);
    if (feedbackAsMatch) return value.replace(trimmed, () => `以 ${feedbackAsMatch[1]} 的身份发送反馈`);
    let relAgoMatch = trimmed.match(/^(\d+)\s*(s|sec|secs|m|min|mins|h|hr|hrs|d|w|mo|y|yr|yrs)\s+ago$/i);
    if (relAgoMatch) {
      const relUnitMap = {
        s: "秒", sec: "秒", secs: "秒",
        m: "分钟", min: "分钟", mins: "分钟",
        h: "小时", hr: "小时", hrs: "小时",
        d: "天", w: "周", mo: "个月",
        y: "年", yr: "年", yrs: "年"
      };
      const unit = relUnitMap[relAgoMatch[2].toLowerCase()] || relAgoMatch[2];
      return value.replace(trimmed, () => `${relAgoMatch[1]} ${unit}前`);
    }
    let pctLeftMatch = trimmed.match(/^(\d+(?:\.\d+)?)%\s*left$/i);
    if (pctLeftMatch) return value.replace(trimmed, () => `${pctLeftMatch[1]}% 剩余`);
    const unitMapShort = { s: "秒", m: "分钟", h: "小时", d: "天" };
    let winCombMatch = trimmed.match(/^(\d+)\s*([smhd])\s+limit,\s*resets in\s+(.+)$/i);
    if (winCombMatch) {
      const u = unitMapShort[winCombMatch[2].toLowerCase()] || winCombMatch[2];
      return value.replace(trimmed, () => `${winCombMatch[1]} ${u}额度，将在 ${translateDuration(winCombMatch[3])}后重置`);
    }
    let winLimMatch = trimmed.match(/^(\d+)\s*([smhd])\s+limit$/i);
    if (winLimMatch) {
      const u = unitMapShort[winLimMatch[2].toLowerCase()] || winLimMatch[2];
      return value.replace(trimmed, () => `${winLimMatch[1]} ${u}额度`);
    }
    let namedLimResetsMatch = trimmed.match(/^(Weekly|Daily|Monthly)\s+limit,\s*resets in\s+(.+)$/i);
    if (namedLimResetsMatch) {
      return value.replace(trimmed, () => `${translateLimitName(namedLimResetsMatch[1])}额度，将在 ${translateDuration(namedLimResetsMatch[2])}后重置`);
    }
    let greetingMatch = trimmed.match(/^Good to see you,\s*(.+?)\.\s*What's next\?$/i);
    if (greetingMatch) {
      return value.replace(trimmed, () => `很高兴见到你，${greetingMatch[1]}。接下来做什么？`);
    }
    greetingMatch = trimmed.match(/^Good (morning|afternoon|evening),\s*(.+?)\.\s*What's next\?$/i);
    if (greetingMatch) {
      const periodMap = { morning: "早上好", afternoon: "下午好", evening: "晚上好" };
      const periodZh = periodMap[greetingMatch[1].toLowerCase()] || greetingMatch[1];
      return value.replace(trimmed, () => `${periodZh}，${greetingMatch[2]}。接下来做什么？`);
    }
    greetingMatch = trimmed.match(/^Welcome back,\s*(.+?)\.\s*What's next\?$/i);
    if (greetingMatch) {
      return value.replace(trimmed, () => `欢迎回来，${greetingMatch[1]}。接下来做什么？`);
    }
    greetingMatch = trimmed.match(/^(?:Hello|Hi),\s*(.+?)\.\s*What's next\?$/i);
    if (greetingMatch) {
      return value.replace(trimmed, () => `你好，${greetingMatch[1]}。接下来做什么？`);
    }
    greetingMatch = trimmed.match(/^Good to see you,\s*(.+?)[.!]$/i);
    if (greetingMatch) {
      return value.replace(trimmed, () => `很高兴见到你，${greetingMatch[1]}。`);
    }
    let seeMoreMatch = trimmed.match(/^(\+\s*)?See\s+(\d+)\s+more$/i);
    if (seeMoreMatch) {
      return value.replace(trimmed, () => `${seeMoreMatch[1] ? "+ " : ""}查看其余 ${seeMoreMatch[2]} 项`);
    }
    let expiresInMatch = trimmed.match(/^Expires in\s+(.+)$/i);
    if (expiresInMatch) return value.replace(trimmed, () => `将在 ${translateDuration(expiresInMatch[1])}后过期`);
    let allowDurMatch = trimmed.match(/^Allow for (\d+)\s*(minutes?|hours?)$/i);
    if (allowDurMatch) {
      const u = allowDurMatch[2].toLowerCase().startsWith("hour") ? "小时" : "分钟";
      return value.replace(trimmed, () => `允许 ${allowDurMatch[1]} ${u}`);
    }
    let alwaysAllowPat = trimmed.match(/^Always allow ['‘’](.+?)['‘’]$/);
    if (alwaysAllowPat) return value.replace(trimmed, () => `始终允许“${alwaysAllowPat[1]}”`);
    let signedByMatch = trimmed.match(/^Signed by\s+(.+)$/);
    if (signedByMatch) return value.replace(trimmed, () => `由 ${signedByMatch[1]} 签名`);
    let unpairDevMatch = trimmed.match(/^Unpair\s+(.+?)\s+\(([^)]+)\)$/);
    if (unpairDevMatch) return value.replace(trimmed, () => `取消配对 ${unpairDevMatch[1]} (${unpairDevMatch[2]})`);
    let remoteActMatch = trimmed.match(/^Remote active\s*\((\d+)\)$/i);
    if (remoteActMatch) return value.replace(trimmed, () => `远程活跃 (${remoteActMatch[1]})`);
    let resumeEnvLoad = trimmed.match(/^(Resuming|Resume) environment to load\s+(.+)$/i);
    if (resumeEnvLoad) {
      const pfx = resumeEnvLoad[1].toLowerCase() === "resuming" ? "正在恢复环境以加载" : "恢复环境以加载";
      return value.replace(trimmed, () => `${pfx} ${resumeEnvLoad[2]}`);
    }
    let cookieSiteAct = trimmed.match(/^(Import|Update|Delete) cookies for\s+(.+)$/i);
    if (cookieSiteAct) {
      const v = { import: "导入", update: "更新", delete: "删除" }[cookieSiteAct[1].toLowerCase()] || cookieSiteAct[1];
      return value.replace(trimmed, () => `${v} ${cookieSiteAct[2]} 的 Cookie`);
    }
    let noCookieSite = trimmed.match(/^No cookies found for\s+(.+?)\s+in Chrome\.$/i);
    if (noCookieSite) return value.replace(trimmed, () => `在 Chrome 中未找到 ${noCookieSite[1]} 的 Cookie。`);
    let errCookieSite = trimmed.match(/^Couldn't import cookies for\s+(.+?)\.\s*Try again\.$/i);
    if (errCookieSite) return value.replace(trimmed, () => `无法为 ${errCookieSite[1]} 导入 Cookie。请重试。`);
    let impCookieMatch = trimmed.match(/^Imported (\d+) cookies?(?: for (.+?))?(?: from Chrome(?: (.+?))?)?(?: and reloaded (.+?))?\.$/i);
    if (impCookieMatch) {
      const n = impCookieMatch[1];
      const site = impCookieMatch[2];
      const prof = impCookieMatch[3];
      const host = impCookieMatch[4];
      let msg = "已";
      if (prof) msg += `从 Chrome（${prof}）`;
      else if (trimmed.includes("from Chrome")) msg += "从 Chrome ";
      if (site) msg += `为 ${site} `;
      msg += `导入 ${n} 个 Cookie`;
      if (host) msg += `并重新加载 ${host}`;
      return value.replace(trimmed, () => `${msg}。`);
    }
    let impItemsMatch = trimmed.match(/^Imported (\d+) items? into Antigravity\.$/i);
    if (impItemsMatch) return value.replace(trimmed, () => `已将 ${impItemsMatch[1]} 项内容导入 Antigravity。`);
    let noSettingsMatch = trimmed.match(/^No settings match\s+[“"]?(.+?)[”"]?$/i);
    if (noSettingsMatch) return value.replace(trimmed, () => `未找到与“${noSettingsMatch[1]}”匹配的设置`);
    let noSitesMatch = trimmed.match(/^No sites match\s+[“"](.+?)[”"]\.?$/i);
    if (noSitesMatch) return value.replace(trimmed, () => `未找到与“${noSitesMatch[1]}”匹配的网站。`);
    let noMcpMatch = trimmed.match(/^No MCP servers found for\s+[“"](.+?)[”"]$/i);
    if (noMcpMatch) return value.replace(trimmed, () => `未找到与“${noMcpMatch[1]}”匹配的 MCP 服务器`);
    let movedQueueMatch = trimmed.match(/^Moved queued message to position (\d+) of (\d+)$/i);
    if (movedQueueMatch) return value.replace(trimmed, () => `已将排队消息移至第 ${movedQueueMatch[1]} 位（共 ${movedQueueMatch[2]} 条）`);
    let zoomFitMatch = trimmed.match(/^Zoom (\d+%),\s*reset to fit$/i);
    if (zoomFitMatch) return value.replace(trimmed, () => `缩放 ${zoomFitMatch[1]}，重置为自适应`);
    if (AUTO_ADAPT) {
      const composed = translateComposed(trimmed);
      if (composed) return value.replace(trimmed, composed);
    }
    return null;
  }

  const adaptivePhrases = Object.freeze({
    "Open": "打开", "Close": "关闭", "Show": "显示", "Hide": "隐藏",
    "Enable": "启用", "Disable": "停用", "Enabled": "已启用", "Disabled": "已停用",
    "Add": "添加", "Remove": "移除", "Create": "创建", "Delete": "删除",
    "Edit": "编辑", "Save": "保存", "Cancel": "取消", "Apply": "应用",
    "Settings": "设置", "Preferences": "偏好设置", "General": "常规",
    "Account": "账号", "Appearance": "外观", "Model": "模型", "Models": "模型",
    "Conversation": "对话", "Conversations": "对话", "Project": "项目", "Projects": "项目",
    "File": "文件", "Files": "文件", "Folder": "文件夹", "Folders": "文件夹",
    "Search": "搜索", "Select": "选择", "Previous": "上一个", "Next": "下一个",
    "New": "新建", "Current": "当前", "Default": "默认", "Custom": "自定义",
    "Update": "更新", "Updates": "更新", "Refresh": "刷新", "Check": "检查",
    "Keyboard": "键盘", "Shortcuts": "快捷键", "Shortcut": "快捷键",
    "Command": "命令", "Commands": "命令", "Terminal": "终端",
    "Permission": "权限", "Permissions": "权限", "Security": "安全",
    "Network": "网络", "Browser": "浏览器", "Tools": "工具", "Tool": "工具",
    "Installed": "已安装", "Available": "可用", "Loading": "正在加载",
    "Retry": "重试", "Error": "错误", "Warning": "警告", "Success": "成功",
    "Details": "详情", "More": "更多", "Less": "更少", "All": "全部",
    "Collapse": "折叠", "Expand": "展开", "Copy": "复制", "Path": "路径",
    "Rules": "规则", "Usage": "用量", "Limit": "额度", "Remaining": "剩余"
  });

  function translateComposed(text) {
    if (text.length > 72 || !/^[A-Za-z][A-Za-z0-9 &/+_.:()'-]*$/.test(text)) return null;
    const tokens = text.split(/(\s+|[&/+():.-])/);
    let translated = 0;
    let words = 0;
    const output = tokens.map((token) => {
      if (!/[A-Za-z]/.test(token)) return token;
      words++;
      const replacement = adaptivePhrases[token];
      if (replacement) { translated++; return replacement; }
      return token;
    });
    if (!words || translated / words < 0.75) return null;
    return output.join("").replace(/\s+/g, " ").trim();
  }

  function isSafeUiTextNode(node) {
    if (shouldSkip(node)) return false;
    const element = node.parentElement;
    if (!element) return false;
    if (element.closest("nav,a[href]")) return false;
    if (element.closest("[data-file-uri],[data-diff-type],[data-line-start],.code-line,.token")) return false;
    return Boolean(element.closest("[role='dialog'],[role='menu'],[role='listbox'],[role='option'],[role='tooltip'],[role='status'],[role='alert'],[role='note'],[role='region'],button,[aria-label],[data-tooltip-content],[data-tooltip],[data-title],[data-radix-popper-content-wrapper],[data-floating-ui-portal],.tooltip,.popover,[popover],[data-state]"));
  }

  const discoveredUnknown = new Set();

  function isTrackableUnknown(text, node) {
    if (!isSafeUiTextNode(node)) return false;
    if (text.length < 2 || text.length > 180 || !/[A-Za-z]{2}/.test(text)) return false;
    if (/[\u3400-\u9fff]/.test(text)) return false;
    if (/https?:|\\|\/Users\/|[{}<>]|^[A-Za-z]:/.test(text)) return false;
    if (/^\.[a-zA-Z0-9._-]+$/.test(text)) return false;
    if (/^#\d+\s*·/.test(text) || /^\d+px$/.test(text) || /^—\s*tok\/s$/.test(text)) return false;
    if (/\.(?:cs|csproj|sln|json|js|ts|tsx|jsx|zip|png|jpg|jpeg|gif|svg|ico|md|txt|log|plist|swift|sh|yml|yaml|toml|lock|bak|tmp|env)$/i.test(text)) return false;
    if (/^(?:LICENSE|LICENCE|README|CHANGELOG|Makefile|Dockerfile|Gemfile|Procfile)$/i.test(text)) return false;
    if (/^(?:Resources|Sources|macOS|bin|dist|node_modules|obj|target|build|public|assets)$/i.test(text)) return false;
    if (/^(?:Implementation Plan|Google Antigravity Current UI Design)$/i.test(text)) return false;
    if (/^\/\//.test(text)) return false;
    if (/^[a-z_$][a-z0-9_$]*(?:\.[a-z_$][a-z0-9_$]*)*[),;]?$/i.test(text) && text === text.toLowerCase()) return false;
    if (/^[a-z]+(?:\s+[a-z]+){1,2}$/.test(text)) return false;
    if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(text)) return false;
    if (/^[A-Z][A-Za-z0-9_.-]*\s?\d+(?:\.\d+)+/.test(text)) return false;
    if (/^[\w.+-]+@[\w.-]+$/.test(text)) return false;
    if (/^Send feedback as /i.test(text)) return false;
    if (/^(?:Gemini|Claude|Orchestrator)\s+(?:Carbon|Neon|Helium|Hydrogen|Argon|Sonnet|Opus|Haiku)\b/i.test(text)) return false;
    const element = node.parentElement;
    if (!element || typeof element.closest !== "function") return false;
    if (element.closest("[data-file-uri],[data-diff-type],[data-line-start],.code-line,.token,[data-conversation-id],[data-cascade-id],[data-project-card],[data-quotable],[data-base-ui-portal],[data-testid*='conversation'],[data-testid*='chat-item'],[data-testid*='breadcrumb'],[data-testid*='context-menu'],[data-testid*='workspace'],[data-testid*='file'],[data-testid*='project'],[data-testid*='history'],[role='article'],.conversation-title,.chat-title,.workspace-title,.project-title,.file-name,.file-tree-item")) return false;
    if (/^(?:git|npm|npx|pnpm|yarn|cargo|python|pip|powershell|bash|sh|cmd|curl|wget|dir|ls|cat)\s+/i.test(text)) return false;
    if (Object.prototype.hasOwnProperty.call(skillSummaries, text)) return false;
    if (["Antigravity", "Alt", "Ctrl", "Shift", "Tab", "Google AI Pro", "Google Chrome", "Google3", "notebooks", "visualization", "Previewing Local Project", "Running Application Locally", "Setting Language to Chinese"].includes(text)) return false;
    return true;
  }

  function collectUnknown() {
    const values = new Set();
    for (const item of discoveredUnknown) {
      if (typeof lookupDict(item) === "string" || translateExact(item, null)) {
        discoveredUnknown.delete(item);
      } else {
        values.add(item);
      }
    }
    const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = (node.nodeValue || "").trim();
      if (!isTrackableUnknown(text, node)) continue;
      if (typeof lookupDict(text) === "string") continue;
      if (translateExact(text, node.parentElement)) continue;
      values.add(text);
    }
    return Array.from(values).sort();
  }

  function shouldSkip(node) {
    const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    return !element || Boolean(element.closest(skippedSelector));
  }

  function shouldSkipAttrs(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) return true;
    return Boolean(element.closest(attrSkippedSelector));
  }

  function translateTextNode(node) {
    if (shouldSkip(node)) return;
    const current = node.nodeValue;
    if (!current) return;
    const rec = originalTextNodes.get(node);
    if (rec && rec.last === current && rec.sig === PACK_SIGNATURE) return;
    const text = rec && rec.last === current ? rec.orig : current;
    const trimmed = text.trim();
    if (!trimmed) return;
    if (trimmed === "when working") {
      const next = node.nextSibling;
      if (next && next.nodeType === Node.TEXT_NODE) {
        const nextRec = originalTextNodes.get(next);
        const nextVal = (nextRec && nextRec.last === next.nodeValue ? nextRec.orig : (next.nodeValue || "")).trim();
        if (nextVal.startsWith("in this project") || nextVal.startsWith("in these conversations")) {
          const isProj = nextVal.includes("project");
          setTranslatedText(node, isProj ? "（在此项目中）。" : "（在此类对话中）。");
          setTranslatedText(next, "");
          const dot = next.nextSibling;
          if (dot && dot.nodeType === Node.TEXT_NODE && dot.nodeValue.trim() === ".") {
            setTranslatedText(dot, " ");
          }
          return;
        }
      }
    }
    if (trimmed === ".") {
      const prev = node.previousSibling;
      if (prev && prev.nodeType === Node.ELEMENT_NODE && (prev.textContent.trim() === "了解更多" || prev.textContent.trim() === "Learn more")) {
        setTranslatedText(node, "。");
        return;
      }
    }
    if (trimmed === "and") {
      const prev = node.previousSibling;
      const next = node.nextSibling;
      if (
        (prev && prev.nodeType === Node.ELEMENT_NODE && /Terms of Service|服务条款/.test(prev.textContent || "")) ||
        (next && next.nodeType === Node.ELEMENT_NODE && /Google Privacy Policy|Google 隐私权政策/.test(next.textContent || ""))
      ) {
        setTranslatedText(node, " 和 ");
        return;
      }
    }
    if (trimmed === "Visit") {
      const next = node.nextSibling;
      if (next && next.nodeType === Node.ELEMENT_NODE && /Legal Help|法律帮助/.test(next.textContent || "")) {
        setTranslatedText(node, "访问 ");
        return;
      }
    }
    if (trimmed === "No") {
      const next = node.nextSibling;
      if (next && /tell the agent what to do instead|改为告诉智能体/.test(next.textContent || next.nodeValue || "")) {
        setTranslatedText(node, text.replace(trimmed, "否"));
        return;
      }
    }
    if ((trimmed === "Yes, allow" || trimmed === "Yes, always allow") && node.nextSibling && node.nextSibling.nodeType === Node.ELEMENT_NODE) {
      setTranslatedText(node, text.replace(trimmed, trimmed === "Yes, allow" ? "是，允许" : "是，始终允许"));
      return;
    }
    if ((trimmed === "in this conversation" || trimmed === "in this project") && node.previousSibling && node.previousSibling.nodeType === Node.ELEMENT_NODE) {
      const pTxt = node.parentElement ? node.parentElement.textContent || "" : "";
      if (pTxt.includes("Yes, allow") || pTxt.includes("是，允许")) {
        setTranslatedText(node, text.replace(trimmed, trimmed === "in this conversation" ? "在本次对话中" : "在当前项目中"));
        return;
      }
    }
    if (trimmed.startsWith("Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires")) {
      setTranslatedText(node, "配置浏览器子智能体（通过 /browser 调用）允许和拒绝的 URL。需要 ");
      let sib = node.nextSibling;
      while (sib) {
        if (sib.nodeType === Node.TEXT_NODE && sib.nodeValue.trim() === ".") {
          setTranslatedText(sib, "。");
          break;
        }
        sib = sib.nextSibling;
      }
      return;
    }
    if (trimmed.startsWith("Allow, ask, or block websites the agent can visit in the browser or read directly (same list as Permissions). Browser subagent requires")) {
      setTranslatedText(node, "允许、询问或禁止智能体可在浏览器中访问或直接读取的网站（与“权限”共用同一列表）。浏览器子智能体需要 ");
      let sib = node.nextSibling;
      while (sib) {
        if (sib.nodeType === Node.TEXT_NODE && sib.nodeValue.trim() === ".") {
          setTranslatedText(sib, "。");
          break;
        }
        sib = sib.nextSibling;
      }
      return;
    }
    const translated = translateExact(text, node.parentElement);
    if (translated) {
      if (translated !== current || !rec || rec.sig !== PACK_SIGNATURE) {
        setTranslatedText(node, translated);
      }
    } else {
      if (rec && rec.last === current) {
        node.nodeValue = rec.orig;
        originalTextNodes.delete(node);
      }
      if (discoveredUnknown.size < 500 && isTrackableUnknown(trimmed, node)) {
        discoveredUnknown.add(trimmed);
      }
    }
  }

  const translatedAttributes = ["aria-label", "title", "placeholder", "data-tooltip-content", "data-tooltip", "data-title", "aria-description"];
  const translatedAttrSelector = translatedAttributes.map((a) => `[${a}]`).join(",");
  const SKIP_ARIA_LABEL_VALUES = new Set(["Cancel"]);

  function translateElement(element) {
    if (!(element instanceof Element) || shouldSkipAttrs(element)) return;
    for (const attribute of translatedAttributes) {
      if (!element.hasAttribute(attribute)) continue;
      const current = element.getAttribute(attribute);
      if (!current) continue;
      if (attribute === "aria-label" && SKIP_ARIA_LABEL_VALUES.has(current.trim())) continue;
      const attrMap = originalAttributes.get(element);
      const rec = attrMap && attrMap.get(attribute);
      if (rec && rec.last === current && rec.sig === PACK_SIGNATURE) continue;
      const original = rec && rec.last === current ? rec.orig : current;
      if (attribute === "aria-label" && SKIP_ARIA_LABEL_VALUES.has(original.trim())) continue;
      const translated = translateExact(original, element);
      if (translated) {
        if (translated !== current || !rec || rec.sig !== PACK_SIGNATURE) {
          rememberAttribute(element, attribute, original, translated);
          if (current !== translated) element.setAttribute(attribute, translated);
        }
      } else if (rec && rec.last === current) {
        element.setAttribute(attribute, rec.orig);
        attrMap.delete(attribute);
      }
    }
  }

  function buildReverseDictionary() {
    const reverse = new Map();
    const add = (source) => {
      for (const [english, chinese] of Object.entries(source)) {
        if (chinese && !reverse.has(chinese)) reverse.set(chinese, english);
      }
    };
    add(dictionary);
    add(extraDictionary);
    add(skillSummaries);
    return reverse;
  }

  function restoreValue(value, reverse) {
    if (!value) return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    if (reverse.has(trimmed)) return value.replace(trimmed, reverse.get(trimmed));
    let match = trimmed.match(/^思考了 (\d+) 秒$/);
    if (match) return value.replace(trimmed, `Thought for ${match[1]}s`);
    match = trimmed.match(/^思考了 (\d+) 分钟$/);
    if (match) return value.replace(trimmed, `Thought for ${match[1]}m`);
    match = trimmed.match(/^工作了 (\d+) 秒$/);
    if (match) return value.replace(trimmed, `Worked for ${match[1]}s`);
    match = trimmed.match(/^工作了 (\d+) 分钟$/);
    if (match) return value.replace(trimmed, `Worked for ${match[1]}m`);
    match = trimmed.match(/^(\d+) 个智能体运行中$/);
    if (match) return value.replace(trimmed, `${match[1]} agents running`);
    match = trimmed.match(/^显示 (\d+) 项明细$/);
    if (match) return value.replace(trimmed, `Show ${match[1]} breakdown${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^再显示 (\d+) 项……$/);
    if (match) return value.replace(trimmed, `Show ${match[1]} more...`);
    match = trimmed.match(/^自定义内容预算还剩 (\d+(?:\.\d+)?)%。$/);
    if (match) return value.replace(trimmed, `${match[1]}% of the customization budget is available.`);
    match = trimmed.match(/^您已使用部分每周额度，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used some of your weekly limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^您的每周额度已用尽，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used all of your weekly limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^您已使用部分 5 小时额度，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used some of your 5-hour limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^您的 5 小时额度已用尽，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used all of your 5-hour limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^您已使用部分每日额度，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used some of your daily limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^您的每日额度已用尽，将在 (.+)后完全刷新。$/);
    if (match) return value.replace(trimmed, `You have used all of your daily limit, it will fully refresh in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^控制智能体可执行的操作。(?:已在 (.+) 中修改)?$/);
    if (match) return value.replace(trimmed, match[1] ? `Controls the actions the agent can take. Modified in ${match[1]}.` : "Controls the actions the agent can take.");
    match = trimmed.match(/^智能体在生成文档时是否请求您进行审查。(?:已在 (.+) 中修改)?$/);
    if (match) return value.replace(trimmed, match[1] ? `Whether the agent asks you to review its documents. Modified in ${match[1]}.` : "Whether the agent asks you to review its documents.");
    match = trimmed.match(/^已在 (.+) 中修改$/);
    if (match) return value.replace(trimmed, `Modified in ${match[1]}`);
    match = trimmed.match(/^您方案的基础额度将在 (.+?) 刷新。若要立即继续使用此模型，请开启使用 AI 超额点数。$/);
    if (match) return value.replace(trimmed, `Your plan's baseline quota will refresh on ${match[1]}. To continue using this model now, enable AI Credit overages.`);
    match = trimmed.match(/^您方案的基础额度将在 (.+?) 刷新。$/);
    if (match) return value.replace(trimmed, `Your plan's baseline quota will refresh on ${match[1]}.`);
    match = trimmed.match(/^来自 (.+) 的消息$/);
    if (match) return value.replace(trimmed, `Message from ${match[1]}`);
    match = trimmed.match(/^来自 (.+) 的错误$/);
    if (match) return value.replace(trimmed, `Error from ${match[1]}`);
    match = trimmed.match(/^来自 (.+) 的任务$/);
    if (match) return value.replace(trimmed, `Task from ${match[1]}`);
    match = trimmed.match(/^来自 (.+) 的回复$/);
    if (match) return value.replace(trimmed, `Response from ${match[1]}`);
    match = trimmed.match(/^来自 (.+) 的结果$/);
    if (match) return value.replace(trimmed, `Result from ${match[1]}`);
    match = trimmed.match(/^已达到个人额度上限。请升级订阅以提升额度限制。将在 (.+?)后重置。$/);
    if (match) return value.replace(trimmed, `Individual quota reached. Please upgrade your subscription to increase your limits. Resets in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^已达到个人额度上限。将在 (.+?)后重置。$/);
    if (match) return value.replace(trimmed, `Individual quota reached. Resets in ${restoreDuration(match[1])}.`);
    match = trimmed.match(/^正在探索 (\d+) 个操作$/);
    if (match) return value.replace(trimmed, `Exploring ${match[1]} action${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^正在探索 (\d+) 个任务$/);
    if (match) return value.replace(trimmed, `Exploring ${match[1]} task${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^正在探索 (\d+) 个文件$/);
    if (match) return value.replace(trimmed, `Exploring ${match[1]} file${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^正在探索 (\d+) 条命令$/);
    if (match) return value.replace(trimmed, `Exploring ${match[1]} command${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^已终止 (\d+) 个子智能体$/);
    if (match) return value.replace(trimmed, `Killed ${match[1]} subagent${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^已启动 (\d+) 个子智能体$/);
    if (match) return value.replace(trimmed, `Spawned ${match[1]} subagent${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^已停止 (\d+) 个子智能体$/);
    if (match) return value.replace(trimmed, `Stopped ${match[1]} subagent${match[1] === "1" ? "" : "s"}`);
    match = trimmed.match(/^(\d+) 个子智能体运行中$/);
    if (match) return value.replace(trimmed, `${match[1]} subagent${match[1] === "1" ? "" : "s"} running`);
    if (trimmed.startsWith("一种高风险模式，会禁用所有安全防护措施")) {
      return value.replace(trimmed, "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.");
    }
    if (trimmed.startsWith("此请求已被 Gemini 过滤器拦截")) {
      if (trimmed.includes("我们政策的更多信息")) {
        return value.replace(trimmed, "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt. You can send feedback or read more about our policies here.");
      }
      if (trimmed.endsWith("您可以")) {
        return value.replace(trimmed, "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt. You can");
      }
      return value.replace(trimmed, "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt.");
    }
    let modelGroupMatch = trimmed.match(/^此分组包含的模型：\s*(.+)$/);
    if (modelGroupMatch) return value.replace(trimmed, `Models within this group: ${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^包含的模型：\s*(.+)$/);
    if (modelGroupMatch) return value.replace(trimmed, `Models included: ${modelGroupMatch[1]}`);
    modelGroupMatch = trimmed.match(/^此层级包含的模型：\s*(.+)$/);
    if (modelGroupMatch) return value.replace(trimmed, `Models within this tier: ${modelGroupMatch[1]}`);
    let reqMatch = trimmed.match(/^剩余请求次数：\s*(\d+)$/);
    if (reqMatch) return value.replace(trimmed, `Requests remaining: ${reqMatch[1]}`);
    let tokMatch = trimmed.match(/^剩余 Token 数：\s*(\d+)$/);
    if (tokMatch) return value.replace(trimmed, `Tokens remaining: ${tokMatch[1]}`);
    let planRestore = trimmed.match(/^当前方案：\s*(.+)$/);
    if (planRestore) return value.replace(trimmed, `Your Plan: ${planRestore[1]}`);
    let availPlanRestore = trimmed.match(/^(.+?)\s+目前仅向\s+(.+?)\s+方案订阅用户开放。$/);
    if (availPlanRestore) return value.replace(trimmed, `${availPlanRestore[1]} is currently available to ${availPlanRestore[2]} plan subscribers.`);
    let clearSiteRestore = trimmed.match(/^清除\s+(.+?)\s+的 Cookie 和网站数据可能会使您退出该网站的登录状态。$/);
    if (clearSiteRestore) return value.replace(trimmed, `Clearing cookies and site data for ${clearSiteRestore[1]} may sign you out of this site.`);
    let weeklyLimitRestore = trimmed.match(/^(.+?)\s+每周额度$/);
    if (weeklyLimitRestore) return value.replace(trimmed, `${weeklyLimitRestore[1]} Weekly Limit`);
    let fiveHourLimitRestore = trimmed.match(/^(.+?)\s+五小时额度$/);
    if (fiveHourLimitRestore) return value.replace(trimmed, `${fiveHourLimitRestore[1]} Five Hour Limit`);
    let modelEffortRestore = trimmed.match(/^((?:Gemini|Claude|GPT)[^\n]*?)\s+(\((?:极低|低|中等|高|超高|最高|编排器)\)|极低|低|中等|高|超高)$/);
    if (modelEffortRestore) {
      const effortEnMap = {
        "极低": "Minimal", "低": "Low", "中等": "Medium", "高": "High", "超高": "Extra High",
        "(极低)": "(Minimal)", "(低)": "(Low)", "(中等)": "(Medium)", "(高)": "(High)",
        "(超高)": "(Extra High)", "(最高)": "(Max)", "(编排器)": "(Orchestrator)"
      };
      return value.replace(trimmed, `${modelEffortRestore[1]} ${effortEnMap[modelEffortRestore[2]]}`);
    }
    let shortcutMatch = trimmed.match(/^((?:(?:Ctrl|Alt|Cmd|Option|Shift|Enter|\+)\s*)+)\s+(当前轮次结束后排队|立即发送|提示词为空时，发送队列中的下一条)$/);
    if (shortcutMatch) {
      const key = shortcutMatch[1].trim();
      const action = shortcutMatch[2].trim();
      let actionEn = "Sends immediately";
      if (action.includes("当前轮次结束后排队")) actionEn = "Queues after the turn";
      else if (action.includes("提示词为空时")) actionEn = "On empty prompt, sends next in queue";
      return value.replace(trimmed, `${key} ${actionEn}`);
    }
    let noticeRestoreMatch = trimmed.match(/^(.+?)\s*现已在付费 Pro 和 Ultra 方案中提供。自\s*(.+?)\s*起，您当前的方案将无法再使用第三方模型。$/);
    if (noticeRestoreMatch) {
      return value.replace(trimmed, `${noticeRestoreMatch[1]} is now available on paid Pro and Ultra plans. Third-party model access will no longer be available on your current plan starting on ${noticeRestoreMatch[2]}.`);
    }
    let removalRestoreMatch = trimmed.match(/^(.+?)\s*将于\s*(.+?)\s*从 Antigravity 中下线。$/);
    if (removalRestoreMatch) {
      return value.replace(trimmed, `${removalRestoreMatch[1]} will be removed from Antigravity on ${removalRestoreMatch[2]}.`);
    }
    let modelRecRestore = trimmed.match(/^请使用 (.+?)！作为更新的模型，它的智能程度更高，速度提升 (.+?)，且成本比 (.+?) 降低 (.+?)。$/);
    if (modelRecRestore) {
      return value.replace(trimmed, `Use ${modelRecRestore[1]}! As a newer model, it delivers more intelligence at ${modelRecRestore[2]} the speed for ${modelRecRestore[4]} less cost than ${modelRecRestore[3]}.`);
    }
    let updatedRestoreMatch = trimmed.match(/^已更新于\s+(.+)$/);
    if (updatedRestoreMatch) return value.replace(trimmed, `Updated ${updatedRestoreMatch[1]}`);
    let allowQuestionRestore = trimmed.match(/^允许\s+(.+?)\s*吗？$/);
    if (allowQuestionRestore) return value.replace(trimmed, `Allow ${allowQuestionRestore[1]}?`);
    let projectRestore = trimmed.match(/^是，并在当前项目中始终允许“(.+?)”$/);
    if (projectRestore) return value.replace(trimmed, `Yes, and always allow '${projectRestore[1]}' in this project`);
    let readingRestore = trimmed.match(/^正在读取\s+(.+)$/);
    if (readingRestore) return value.replace(trimmed, `Reading ${readingRestore[1]}`);
    let creditsRestore = trimmed.match(/^可用 AI 点数：\s*(.+)$/);
    if (creditsRestore) return value.replace(trimmed, `Available AI Credits: ${creditsRestore[1]}`);
    let convCountRestore = trimmed.match(/^(\d+)\s+个活跃对话$/);
    if (convCountRestore) return value.replace(trimmed, `${convCountRestore[1]} active conversation${convCountRestore[1] === "1" ? "" : "s"}`);
    convCountRestore = trimmed.match(/^(\d+)\s+个归档对话$/);
    if (convCountRestore) return value.replace(trimmed, `${convCountRestore[1]} archived conversation${convCountRestore[1] === "1" ? "" : "s"}`);
    convCountRestore = trimmed.match(/^(\d+)\s+个活跃对话与\s+(\d+)\s+个归档对话$/);
    if (convCountRestore) return value.replace(trimmed, `${convCountRestore[1]} active conversation${convCountRestore[1] === "1" ? "" : "s"} and ${convCountRestore[2]} archived conversation${convCountRestore[2] === "1" ? "" : "s"}`);
    let deleteRestore = trimmed.match(/^永久删除\s+(.+?)，包括\s+(\d+)\s+个活跃对话。?$/);
    if (deleteRestore) return value.replace(trimmed, `Permanently delete ${deleteRestore[1]} including ${deleteRestore[2]} active conversation${deleteRestore[2] === "1" ? "" : "s"}.`);
    deleteRestore = trimmed.match(/^永久删除\s+(.+?)，包括\s+(\d+)\s+个归档对话。?$/);
    if (deleteRestore) return value.replace(trimmed, `Permanently delete ${deleteRestore[1]} including ${deleteRestore[2]} archived conversation${deleteRestore[2] === "1" ? "" : "s"}.`);
    deleteRestore = trimmed.match(/^永久删除\s+(.+?)，包括\s+(\d+)\s+个活跃对话与\s+(\d+)\s+个归档对话。?$/);
    if (deleteRestore) return value.replace(trimmed, `Permanently delete ${deleteRestore[1]} including ${deleteRestore[2]} active conversation${deleteRestore[2] === "1" ? "" : "s"} and ${deleteRestore[3]} archived conversation${deleteRestore[3] === "1" ? "" : "s"}.`);
    deleteRestore = trimmed.match(/^永久删除\s+(.+?)。?$/);
    if (deleteRestore) return value.replace(trimmed, `Permanently delete ${deleteRestore[1]}.`);
    if (trimmed === "（在此类对话中）。") return value.replace(trimmed, "when working in these conversations.");
    if (trimmed === "（在此项目中）。") return value.replace(trimmed, "when working in this project.");
    let manageRestore = trimmed.match(/^管理(项目|工作区)(文件夹|资源)、智能体设置及权限。?$/);
    if (manageRestore) {
      const scope = manageRestore[1] === "项目" ? "project" : "workspace";
      const item = manageRestore[2] === "资源" ? "resources" : "folders";
      return value.replace(trimmed, `Manage ${scope} ${item}, agent settings, and permissions.`);
    }
    let alsoIncludesRestore = trimmed.match(/^还会应用\s+全局权限\s+（在(此项目|此类对话)中）。?$/);
    if (alsoIncludesRestore) {
      const isProj = alsoIncludesRestore[1] === "此项目";
      return value.replace(trimmed, `Also includes Global Permissions when working ${isProj ? "in this project." : "in these conversations."}`);
    }
    let earlierStepRestore = trimmed.match(/^显示较早的\s+(\d+)\s+个步骤$/);
    if (earlierStepRestore) return value.replace(trimmed, `Show ${earlierStepRestore[1]} earlier step${earlierStepRestore[1] === "1" ? "" : "s"}`);
    let seekBackRestore = trimmed.match(/^快退\s+(\d+)\s+秒\s*\(←\)$/);
    if (seekBackRestore) return value.replace(trimmed, `Back ${seekBackRestore[1]}s (←)`);
    let seekFwdRestore = trimmed.match(/^快进\s+(\d+)\s+秒\s*\(→\)$/);
    if (seekFwdRestore) return value.replace(trimmed, `Forward ${seekFwdRestore[1]}s (→)`);
    if (trimmed.startsWith("配置浏览器子智能体（通过 /browser 调用）允许和拒绝的 URL。需要")) {
      return value.replace(trimmed, "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires");
    }
    if (trimmed.startsWith("允许、询问或禁止智能体可在浏览器中访问或直接读取的网站")) {
      return value.replace(trimmed, "Allow, ask, or block websites the agent can visit in the browser or read directly (same list as Permissions). Browser subagent requires");
    }
    return null;
  }

  function restoreLegacy(root) {
    if (!root) return;
    const reverse = buildReverseDictionary();
    const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = textWalker.nextNode())) {
      if (shouldSkip(textNode)) continue;
      const restored = restoreValue(textNode.nodeValue, reverse);
      if (restored && restored !== textNode.nodeValue) textNode.nodeValue = restored;
    }
    if (root.querySelectorAll) {
      root.querySelectorAll(translatedAttrSelector).forEach((element) => {
        if (shouldSkipAttrs(element)) return;
        for (const attribute of translatedAttributes) {
          if (!element.hasAttribute(attribute)) continue;
          const value = element.getAttribute(attribute);
          const restored = restoreValue(value, reverse);
          if (restored && restored !== value) element.setAttribute(attribute, restored);
        }
      });
    }
  }

  const scanFilter = {
    acceptNode(node) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches && node.matches(skippedSelector)) {
          if ((node.tagName === "INPUT" || node.tagName === "TEXTAREA") && !shouldSkipAttrs(node)) {
            translateElement(node);
          }
          return NodeFilter.FILTER_REJECT;
        }
        translateElement(node);
        return NodeFilter.FILTER_SKIP;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  };

  function scan(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
    const scanRoot = root === document ? (document.body || document.documentElement) : root;
    if (!scanRoot) return;
    if (scanRoot.nodeType === Node.ELEMENT_NODE && scanRoot.matches && scanRoot.matches(skippedSelector)) {
      if ((scanRoot.tagName === "INPUT" || scanRoot.tagName === "TEXTAREA") && !shouldSkipAttrs(scanRoot)) {
        translateElement(scanRoot);
      }
      return;
    }
    translateSkillCards(scanRoot);
    if (scanRoot.nodeType === Node.ELEMENT_NODE) translateElement(scanRoot);
    const textWalker = document.createTreeWalker(
      scanRoot,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      scanFilter
    );
    let textNode;
    while ((textNode = textWalker.nextNode())) {
      translateTextNode(textNode);
    }
  }

  let scheduled = false;
  const pendingRoots = new Set();
  function scheduleScan(root) {
    pendingRoots.add(root && root.nodeType ? root : (document.body || document.documentElement));
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (pendingRoots.size === 0) return;
      if (pendingRoots.size > 200) {
        pendingRoots.clear();
        scan(document.body || document.documentElement);
        return;
      }
      const roots = Array.from(pendingRoots);
      const rootSet = new Set(roots);
      pendingRoots.clear();
      for (let i = 0; i < roots.length; i++) {
        const r = roots[i];
        if (!r || (r !== document && !r.isConnected)) continue;
        let covered = false;
        for (let p = r.parentNode; p; p = p.parentNode) {
          if (rootSet.has(p)) {
            covered = true;
            break;
          }
        }
        if (!covered) scan(r);
      }
    });
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "characterData") {
        if (!shouldSkip(mutation.target)) scheduleScan(mutation.target);
      } else if (mutation.type === "attributes") {
        if (!shouldSkipAttrs(mutation.target)) translateElement(mutation.target);
      } else {
        if (mutation.target && mutation.target.nodeType === Node.ELEMENT_NODE && shouldSkip(mutation.target)) continue;
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            scheduleScan(node);
          }
        }
      }
    }
  });

  function restoreFromWeakMaps(targetRoot) {
    const root = targetRoot === document ? (document.body || document.documentElement) : targetRoot;
    if (!root) return;
    const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = textWalker.nextNode())) {
      const rec = originalTextNodes.get(textNode);
      if (rec) {
        if (textNode.nodeValue === rec.last) {
          try { textNode.nodeValue = rec.orig; } catch (_) {}
        }
        originalTextNodes.delete(textNode);
      }
    }
    if (root.querySelectorAll) {
      root.querySelectorAll(translatedAttrSelector).forEach((element) => {
        const values = originalAttributes.get(element);
        if (!values) return;
        for (const [attribute, rec] of values) {
          if (element.getAttribute(attribute) === rec.last) {
            try { element.setAttribute(attribute, rec.orig); } catch (_) {}
          }
        }
        originalAttributes.delete(element);
      });
    }
  }

  function restore() {
    try { observer.disconnect(); } catch (_) {}
    restoreFromWeakMaps(document);
    restoreLegacy(document);
    try { localStorage.setItem(DISABLED_KEY, "1"); } catch (_) {}
    delete window.__antigravityZhAssistant;
    return { ok: true, version: VERSION, restored: true };
  }

  if (previousAssistant) {
    restoreFromWeakMaps(document);
    restoreLegacy(document);
  }
  delete window.__antigravityZhAssistant;
  let isDisabled = false;
  try {
    isDisabled = localStorage.getItem(DISABLED_KEY) === "1";
  } catch (_) {}
  if (isDisabled) {
    restoreFromWeakMaps(document);
    restoreLegacy(document);
    return { ok: true, version: VERSION, disabled: true };
  }

  scan(document);
  observer.observe(document.documentElement || document, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: translatedAttributes
  });

  window.__antigravityZhAssistant = {
    version: VERSION,
    packSignature: PACK_SIGNATURE,
    scan,
    observer,
    collectUnknown,
    restore,
    getTranslatedCount: () => translatedHitCount
  };
  return { ok: true, version: VERSION, reused: false, translatedCount: translatedHitCount };
})();
