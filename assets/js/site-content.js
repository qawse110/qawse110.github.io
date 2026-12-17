/*
 * ORBITAL INDEX — 单一内容源
 * 修改项目、制作原则或技术索引后刷新页面即可。
 * 作品事实来自相应仓库的 README；不要把未验证的经历或指标写进这里。
 */
window.ORBITAL_CONTENT = {
  projects: [
    {
      id: 'dsh-launcher',
      index: '01',
      name: 'DshLauncher',
      kicker: 'ANDROID / RUNTIME',
      summary: '把 DeepSeek Harness 的完整运行环境，装进一台 Android 手机。',
      proof: '单 APK 内置 Node.js aarch64 运行时，在设备本地启动 dsh web；无需 Termux 或外部 Node。',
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
      summary: '用自然语言驱动战斗模拟、遗器分析与配队决策。',
      proof: '接入多种 LLM，以 Function Calling 调用 17 个游戏工具；覆盖伤害模拟、遗器评分、配队对比与星魂提升。',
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
      summary: '把桌面三栏工作台折叠成手机端全屏外壳，再在需要时把完整对话交还。',
      proof: 'DeepSeek Harness Web 客户端的移动端布局插件；支持动态根布局、SafeSlot 与会话自动导航。',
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
      proof: 'Kotlin / Compose / Room；六维角色评分、队伍评分、自动配队与遗器调优、持续伤害模拟。',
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