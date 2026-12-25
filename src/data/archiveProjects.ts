export interface ArchiveProject {
  year: string;
  name: string;
  summary: string;
  stack: string[];
  repoUrl: string;
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    year: '2024',
    name: 'PersonalWebSite',
    summary: '早期个人站点与交互实验场，沉淀了基础的静态构建与自定义域名部署链路。',
    stack: ['Vue', 'TypeScript', 'CSS3'],
    repoUrl: 'https://github.com/qwe6802557/PersonalWebSite'
  },
  {
    year: '2022',
    name: 'Forum-Web',
    summary: '全栈技术社区原型，实现帖子流、富文本评论、权限路由与基础状态持久化。',
    stack: ['Vue', 'Node.js', 'REST API'],
    repoUrl: 'https://github.com/qwe6802557/Forum-Web'
  },
  {
    year: '2020',
    name: 'mobile-app',
    summary: '与毕业设计同期的移动端混合应用探索，验证了扫码录入与车间移动巡检交互。',
    stack: ['Hybrid App', 'Vue', 'Mobile UI'],
    repoUrl: 'https://github.com/qwe6802557/mobile-app'
  }
];
