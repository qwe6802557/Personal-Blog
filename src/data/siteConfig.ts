export interface NavItem {
  label: string;
  href: string;
}

export interface TimelineEntry {
  year: string;
  phase: string;
  title: string;
  detail: string;
  stack: string[];
  heritage?: boolean;
}

export const SITE_CONFIG = {
  brand: 'LuoYang Studio',
  title: '罗洋 (LuoYang) · 全栈工程与个人作品志',
  description:
    '从 2020 年毕业设计到 2026 年跨端云笔记与 AI 编码智能体：记录真实系统的架构演进、工程重构与产品落地。',
  author: '罗洋 (LuoYang)',
  siteUrl: 'https://blog.yanggenbwebsite.site',
  githubUrl: 'https://github.com/qwe6802557',
  repoUrl: 'https://github.com/qwe6802557/Personal-Blog',
  icpNumber: '蜀ICP备2026054363号-1',
  icpUrl: 'https://beian.miit.gov.cn/',
  navItems: [
    { label: '首页', href: '/' },
    { label: '代表作', href: '/work' },
    { label: '工程志', href: '/blog' },
    { label: '关于', href: '/about' }
  ] satisfies NavItem[],
  liveProducts: [
    {
      name: 'ERJ Chat / AI 智能体',
      url: 'https://aichat.yanggenbwebsite.site',
      note: '线上实时体验'
    },
    {
      name: '囧人云笔记 Web',
      url: 'https://notes.yanggenbwebsite.site/welcome',
      note: '线上实时体验'
    },
    {
      name: 'fur-admin 沙盒',
      url: '/demos/fur-admin',
      note: '2020 毕设前端交互演示'
    }
  ]
} as const;

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    year: '2020',
    phase: 'Origin · 毕业设计',
    title: 'fur-admin 板式家具全流程生产管理系统',
    detail:
      '独立完成需求调研、MySQL 表结构建模、Egg.js + Sequelize 服务端与 Vue 2.5 多角色管理后台，支持扫码溯源、生产计划审批流与 Socket.IO 实时提醒。',
    stack: ['Vue 2.5', 'ElementUI', 'ECharts 4', 'Egg.js', 'MySQL'],
    heritage: true
  },
  {
    year: '2021 — 2024',
    phase: 'Foundation · 复杂业务与微前端',
    title: '企业级多端管理平台与数字孪生实践',
    detail:
      '深耕大型 Vue / React 工程、Qiankun 微前端与多端协同架构，沉淀高密度数据交互、GIS/3D 空间渲染及组件化治理规范。',
    stack: ['TypeScript', 'Vue 2/3', 'React', 'Qiankun', 'Vite']
  },
  {
    year: '2025 — 2026',
    phase: 'Craft · AI 编码智能体与跨端云笔记',
    title: 'AI-Chat-Project 与 Cloud-Notes-Software 双旗舰落地',
    detail:
      '先后独立打造支持多模型编排与桌面端编码代理的 ERJ Chat / ERJ Code，以及覆盖 Web、Electron 桌面端与 React Native 移动端的端到端加密云笔记平台，持续以工业级重构标准打磨代码质量。',
    stack: ['React 19', 'Vue 3', 'Electron', 'NestJS', 'Express 5', 'MongoDB']
  }
];
