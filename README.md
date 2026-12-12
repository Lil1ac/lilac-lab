# Lilac Lab

[在线主页](https://lilac-lab.vercel.app/) · [项目](https://lilac-lab.vercel.app/projects) · [技术笔记](https://lilac-lab.vercel.app/blog) · [简历](https://lilac-lab.vercel.app/about) · [English](README.en.md)

Lilac 的技术主页，展示 Java 后端与 AI Agent 项目、对照实验和工程笔记。项目与笔记可以相互跳转。支持浅色与深色模式、手机浏览和简历打印。

## 代表项目

- [Kazami](https://lilac-lab.vercel.app/projects/kazami) 在独立的 Git 工作树中修复 GitHub Issue，通过同一组用例对照基准版本和候选补丁。
- [Agent 工作流实训平台](https://lilac-lab.vercel.app/projects/workflow-lab) 支持工作流编排、节点试运行和自动评分。案例对比了集中提交与分批提交时的评测耗时。
- [面试工作台](https://lilac-lab.vercel.app/projects/interview-workbench) 将岗位、简历版本和面试记录关联，保留复习资料的页码和视频时间点。

## 本地运行

```sh
npm ci
npm run dev
```

访问 [localhost:3000](http://localhost:3000)。内容与字体随站点一起构建，浏览公开页面无需配置 GitHub。

## 页面

| 路径 | 用途 |
| --- | --- |
| `/` | 个人简介、代表项目、实验记录、技术笔记和技术栈 |
| `/projects` | 按分类筛选全部项目 |
| `/projects/[slug]` | 项目案例、测试条件与相关笔记 |
| `/blog` 和 `/blog/[slug]` | 笔记列表与正文 |
| `/about` | 教育、项目经历、技术栈和可打印的公开简历 |
| `/admin` | 内容编辑器，配置后可提交到 GitHub |

## 维护

- 项目使用 Next.js App Router、TypeScript、Tailwind CSS、Geist 和 Lucide。
- [内容维护](docs/content-guide.md) 说明了 JSON 字段、项目及笔记关联和后台配置。
- [部署与验收](docs/deployment.md) 说明了 GitHub 提交、Vercel 生产部署和正式域名检查。
- [插画与提示词](docs/artwork.md) 记录了资源路径与原始提示词。
- 运行 `npm run lint`、`npm test` 和 `npm run build` 进行检查，使用 `npm start` 预览构建。
