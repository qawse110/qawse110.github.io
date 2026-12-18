# 作品介绍

ORBITAL INDEX 收录四件公开作品。它们从设备运行时、LLM 工具调用，到移动外壳与离线模拟，共同回答一个问题：怎样把复杂能力，变成更轻、更直接的体验。

以下文案只依据各仓库 README 中可核实的事实撰写，不包含用户数、性能提升或评价类表述。站内作品卡使用每节的「短介绍」；「完整介绍」适合用于长文、项目说明或对外介绍。

## 01 · DshLauncher

**一句话**：把一整个 DeepSeek Harness 运行环境，装进一只 Android 安装包。

**短介绍**：面向 Android 的单 APK 启动器。内置 Node.js aarch64 运行时与 Termux 工具链，通过官方 npm 包安装、更新 dsh，并在设备本地启动 dsh web，用内嵌 WebView 打开工作台。无需另装 Termux 或外部 Node，联网只用于首次安装与后续更新。

**完整介绍**：

让手机本地成为一个完整的 dsh 工作环境，是 DshLauncher 要解决的问题。它把 Node.js aarch64 运行时、Termux 工具链与 WebView 界面一起收进单个 APK：打开后自动完成解压、安装、适配与启动，`dsh web` 运行在设备本机的 `127.0.0.1:3080`，界面就在应用内。dsh 本体不是源码拷贝，而是通过官方 npm 包安装与更新，用户也无需另外安装 Termux 或准备外部 Node。

启动器把「尽量不改 dsh 本体」作为架构原则：凡能由插件实现的功能，都经官方 `dsh plugin` 通道下沉为内置插件；脚本只保留加载期与 WebView 引导期绕不开的 Android 兼容修复。服务就绪后自动进入 WebUI，同一地址也可以用任意浏览器访问；此外还提供系统与在线双 TTS、悬浮状态条和桌宠样式。联网只用于首次安装与后续更新，日常入口就是这一只 APK。

**技术索引**：Kotlin · Android · Node.js

**仓库**：[qawse110/dsh-launcher-android](https://github.com/qawse110/dsh-launcher-android)

## 02 · StarRail AI-Agent

**一句话**：用一句自然语言，调动一整套星穹铁道战斗分析。

**短介绍**：基于 LLM 的 Android 智能助手，支持 DeepSeek、OpenAI、Gemini 等多种 LLM 提供商。通过 Function Calling 调用 17 个游戏工具，把自然语言接到 8 乘区伤害公式、行动轴估算、遗器评分、配队对比与星魂提升评估上。

**完整介绍**：

StarRail AI-Agent 是一个基于 LLM 的 Android 智能助手：用户用自然语言提问，模型不只生成回答，还通过 Function Calling 调用 17 个游戏工具，把对话接到具体的分析任务上。它支持 DeepSeek、OpenAI、Gemini 等多种 LLM 提供商，API Key、端点、模型与温度等可在应用内配置，并可以直接测试连接。

在战斗侧，它使用 8 乘区伤害公式，估算行动轴与行动值，并对同谐、虚无、同属性与生存位等配队增益做角色战斗模型量化；在养成侧，它提供三个维度的遗器评分、按命途匹配的套装推荐与升级建议，也能比较队伍协同并做战斗模型量化 DPS，或给出星魂收益曲线、精炼性价比与升级路径。对话历史、Markdown 回复、一键复制，以及以 JSON 实时写入设备的数据持久化，让这套分析成为一个可以持续使用的随身助手。

**技术索引**：Kotlin · LLM · Function Calling

**仓库**：[qawse110/starrail-ai-agent](https://github.com/qawse110/starrail-ai-agent)

## 03 · dsh-client-ui-mobile

**一句话**：把桌面三栏工作台折叠进手机，打开会话时再交还完整对话。

**短介绍**：DeepSeek Harness Web 客户端的移动端外壳插件。窄屏时在 shell.overlay 上注册全屏 MobileFrame 与悬浮 TabBar，提供会话、工具、设置三个标签页；点开会话即让位给桌面框架的真实对话界面，完整保留流式回复与工具调用。

**完整介绍**：

dsh-client-ui-mobile 是 DeepSeek Harness Web 客户端的一款移动端外壳插件。它不接管桌面框架的 `root` 槽位，而是在 `shell.overlay` 上注册两个条目：全屏的 `MobileFrame` 与悬浮的 `TabBar`。窄屏下，MobileFrame 浮在桌面三栏布局之上，提供会话、工具与设置三个标签页；底部导航在用户进入会话后仍会保留，并折叠成单一的「返回」控件。两个条目共享同一份只记录标签选择的导航状态，回到壳内时仍停留在原来的标签。

当用户点开一条会话，移动外壳会退场，把屏幕让给桌面框架的真实对话界面，完整保留流式回复与工具调用机制。屏幕变宽（达到 768px 及以上）时，两个条目都不渲染，桌面布局继续独立工作。

设计上，这是一套克制的混合外壳：移动端优先把「找会话、回到对话」做顺，而不是在窄屏里重做整个工作台。因此，创建会话、切换模型与管理工作区仍由桌面布局承担；移动端会话列表目前也没有搜索、筛选或单条删除。这些边界让它保持为一个可插拔的小插件，而不是另一套客户端。

**技术索引**：TypeScript · Web UI · Plugin

**仓库**：[qawse110/dsh-client-ui-mobile](https://github.com/qawse110/dsh-client-ui-mobile)

## 04 · StarRailTool

**一句话**：离线优先的配装与战斗模拟实验室。

**短介绍**：用 Kotlin / Jetpack Compose / Room 写成的星铁配装工具。录入真实角色面板后，做六维角色评分、队伍评分、自动配队与遗器调优；内置战斗模拟器覆盖持续伤害、增益累积、暴击期望与等级压制，让每次调整都有计算依据。

**完整介绍**：

StarRailTool 是一个面向《崩坏：星穹铁道》的 Android 配装与战斗模拟工具，使用 Kotlin、Jetpack Compose、Material 3 与 Room，按 MVVM + StateFlow + Repository 组织。它允许玩家录入自定义角色面板——光锥、遗器、主属性、副词条、星魂与备注——再让真实的 `PlayerBuild` 参与伤害与评分，而不是停留在一张静态成绩单上。

它的评分与调优分成几个层次：角色侧给出单位价值、循环、配队、场景、机制覆盖，以及治疗护盾 `utilityScore` 六个维度；队伍侧用 DES 模拟得到总伤、治疗、护盾、击杀回合与分维评分，并可自动配队（Role 剪枝、弱点启发式、DES 精排 Top-N）。自动遗器调优会在 4+2 套装与主词条空间中搜索，以期望 `unitValue` 为目标函数，结果可以写回面板。战斗模拟器覆盖 DOT 持续伤害、Buff 累积、暴击期望、等级压制与弱点易伤。

「离线优先」是它的定位：本地面板管理、评分、调优与模拟是主轴，同时保留从远程数据源拉取角色数据的网络通道。它想做的，是把「这件装备值不值、这套队伍能打多少」变成可以反复试算、随时回看的本地实验室。

**技术索引**：Kotlin · Jetpack Compose · Room

**仓库**：[qawse110/StarRailTool](https://github.com/qawse110/StarRailTool)
