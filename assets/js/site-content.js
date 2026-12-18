/*
 * ORBITAL INDEX — 单一内容源
 * 修改项目、制作原则或技术索引后刷新页面即可。
 * 作品事实来自相应仓库的 README；不要把未验证的经历或指标写进这里。
 * 站内短文对应 WORKS.md 的「短介绍」，完整版见该文件。
 */
window.ORBITAL_CONTENT = {
  projects: [
    {
      id: 'dsh-launcher',
      index: '01',
      name: 'DshLauncher',
      kicker: 'ANDROID / RUNTIME',
      summary: '把一整个 DeepSeek Harness 运行环境，装进一只 Android 安装包。',
      proof: '面向 Android 的单 APK 启动器。内置 Node.js aarch64 运行时与 Termux 工具链，通过官方 npm 包安装、更新 dsh，并在设备本地启动 dsh web，用内嵌 WebView 打开工作台。无需另装 Termux 或外部 Node，联网只用于首次安装与后续更新。',
      stack: ['Kotlin', 'Android', 'Node.js'],
      accent: 'lime',
      visual: 'launcher',
      repo: 'https://github.com/qawse110/dsh-launcher-android'
    },
    {
      id: 'starrail-ai-agent',
      index: '02',
      name: 'StarRail AI-Agent',
      kicker: 'AI AGENT / GAME TOOLS',
      summary: '用一句自然语言，调动一整套星穹铁道战斗分析。',
      proof: '基于 LLM 的 Android 智能助手，支持 DeepSeek、OpenAI、Gemini 等多种 LLM 提供商。通过 Function Calling 调用 17 个游戏工具，把自然语言接到 8 乘区伤害公式、行动轴估算、遗器评分、配队对比与星魂提升评估上。',
      stack: ['Kotlin', 'LLM', 'Function Calling'],
      accent: 'ice',
      visual: 'agent',
      repo: 'https://github.com/qawse110/starrail-ai-agent'
    },
    {
      id: 'dsh-client-ui-mobile',
      index: '03',
      name: 'dsh-client-ui-mobile',
      kicker: 'PLUGIN / MOBILE UI',
      summary: '把桌面三栏工作台折叠进手机，打开会话时再交还完整对话。',
      proof: 'DeepSeek Harness Web 客户端的移动端外壳插件。窄屏时在 shell.overlay 上注册全屏 MobileFrame 与悬浮 TabBar，提供会话、工具、设置三个标签页；点开会话即让位给桌面框架的真实对话界面，完整保留流式回复与工具调用。',
      stack: ['TypeScript', 'Web UI', 'Plugin'],
      accent: 'violet',
      visual: 'mobile',
      repo: 'https://github.com/qawse110/dsh-client-ui-mobile'
    },
    {
      id: 'starrail-tool',
      index: '04',
      name: 'StarRailTool',
      kicker: 'ANDROID / COMPOSE',
      summary: '离线优先的配装与战斗模拟实验室。',
      proof: '用 Kotlin / Jetpack Compose / Room 写成的星铁配装工具。录入真实角色面板后，做六维角色评分、队伍评分、自动配队与遗器调优；内置战斗模拟器覆盖持续伤害、增益累积、暴击期望与等级压制，让每次调整都有计算依据。',
      stack: ['Kotlin', 'Compose', 'Room'],
      accent: 'solar',
      visual: 'lab',
      repo: 'https://github.com/qawse110/StarRailTool'
    }
  ],

  principles: [
    {
      number: '01',
      title: '收进一个入口',
      text: '把运行时和环境收进一个 APK；复杂留在背后，用户只需要打开一个入口。',
      signal: 'SINGLE APK → LOCAL RUNTIME'
    },
    {
      number: '02',
      title: '让模型动手',
      text: '不止让 LLM 说话，而是通过工具调用，把回答带进战斗模拟、配队与真实计算。',
      signal: 'LLM → 17 TOOLS → ACTION'
    },
    {
      number: '03',
      title: '设备更小，能力不打折',
      text: '把桌面工作台折叠进手机，把离线工具留在本机；屏幕变小，体验不缩水。',
      signal: 'MOBILE SHELL → OFFLINE FIRST'
    }
  ],

  stack: [
    { number: '01', name: 'Kotlin', detail: 'Android · Compose' },
    { number: '02', name: 'TypeScript', detail: 'Web UI · Plugin' },
    { number: '03', name: 'LLM Agents', detail: 'Function Calling' },
    { number: '04', name: 'Node.js', detail: 'Embedded Runtime' }
  ]
};