# Personal-Blog · 罗洋 (LuoYang) 个人全栈博客与作品集

> 线上地址：[https://blog.yanggenbwebsite.site](https://blog.yanggenbwebsite.site)

基于 **Astro 5 + React 19 Islands + Tailwind CSS v4 + MDX + GSAP/Lenis + Pagefind** 构建的个人全栈博客与工程作品集，完整呈现从 2020 年毕业设计到 2026 年跨端产品落地的演进轨迹。

## 核心代表作矩阵

| 编号 | 项目 | 年份 | 体验入口 | 源码仓库 |
| :--- | :--- | :--- | :--- | :--- |
| `01` | **fur-admin**（板式家具生产管理系统） | 2020 毕设 | [内置纯前端交互沙盒](https://blog.yanggenbwebsite.site/demos/fur-admin) | [GitHub](https://github.com/qwe6802557/fur-admin) |
| `02` | **AI-Chat-Project**（ERJ Chat & ERJ Code） | 2025—2026 | [线上实时体验](https://aichat.yanggenbwebsite.site) | [GitHub](https://github.com/qwe6802557/AI-Chat-Project) |
| `03` | **Cloud-Notes-Software**（囧人云笔记） | 2025—2026 | [线上实时体验](https://notes.yanggenbwebsite.site/welcome) | [GitHub](https://github.com/qwe6802557/Cloud-Notes-Software) |

## 工程规范与目录结构

- **三文件高内聚目录拆分**：核心布局、页面板块（`src/sections/*`）与交互组件（`src/components/*`）按模板（`.astro`/`.tsx`）、脚本逻辑（`.ts`）与局部样式（`styles.css`）分离组织。
- **双主题视觉体系**：默认「纸墨浅色（Daylight Paper）」并支持无缝切换「墨炭深色（Obsidian Ink）」，克制单主强调色（钴蓝）与 2020 毕设暖琥珀标尺。
- **自动化代码宪法守卫**：`tests/blogConstitution.test.mjs` 强制校验 0 个超 500 行文件、0 序号步骤注释、0 原始 UI Emoji 与目录拆分红线。

## 本地开发与校验

```bash
npm install
npm run dev       # 本地预览 http://localhost:4321
npm run check     # astro check + tsc --noEmit + eslint --max-warnings=0 + 单元测试
npm run build     # 静态构建并生成 Pagefind 索引
```
