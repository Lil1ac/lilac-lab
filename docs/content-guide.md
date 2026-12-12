# 主页内容维护

项目、技术笔记和个人资料来自 `content/*.json`。构建时直接读取这些文件，无需 GitHub 令牌。项目资料依据 2026 年 12 月 12 日的仓库和简历整理。其他项目的提交不会自动改写本站内容。

## 更新个人资料

- `profile.json` 中的 `name` 是首页和公开简历使用的署名，`handle` 是站点名称。导航通过 `links` 中名为 GitHub 的链接获取个人主页地址。
- `site.json` 中的 `availability` 保存实习状态，留空会隐藏绿点和文案。`bio` 和 `education` 用于简历页。教育经历的字段是 `school`、`degree`、`period`、`extra`。
- `skills.json` 维护首页和简历共用的技术分组、实践说明和工具名。
- 进入 `/about` 选择「打印 / 保存 PDF」可导出当前公开版。页面复用站内数据，未关联私人简历文件。

## 新增项目

在 `projects.json` 中新增记录。公开内容选取与求职方向相关的工程项目，以客观表述说明场景、实现和验证条件，避免第一人称叙事。以下示例未公开仓库地址。

```json
{
  "slug": "my-tool",
  "title": "工具名称",
  "category": "实用工具",
  "description": "用一两句话说明谁在什么情况下会用这个项目。",
  "tags": ["Java", "PostgreSQL"],
  "featured": false,
  "updatedAt": "2026-12-12",
  "href": "",
  "details": ["第一段说明使用场景。", "第二段解释最关键的技术选择。"],
  "result": "记录样本、测试条件和指标。"
}
```

- 每个项目和每篇笔记都要有各自唯一的 `slug`，可用英文字母、数字、连字符和下划线。
- 目录按文件顺序展示，按 `category` 筛选。`featured` 为 true 的项目会出现在首页和公开简历中。可选 `cover` 指向已有的本地图片，例如 `/art/kazami.webp`。封面建议使用 5∶2 构图。
- 填写 `details` 后会生成 `/projects/<slug>`。若项目公开，可同时提供 `href` 作为源码链接。未填写正文时，必须提供链接。可选 `result` 显示在案例详情和公开简历中。
- 案例正文每行一段。以 `## ` 开头会显示为小标题。Kazami 页用了单独一行的 `[循环下标演示]` 插入本地演示。演示只重现测试样例里的两种算法。

## 首页实验记录

在 `content/experiments.json` 调整实验内容。每组用 `topic` 显示切换按钮，`title` 和 `copy` 写发现及过程，`metric` 写指标，`context` 交代数据来自哪次测试。两条数据放在 `values` 中，共用一个从零开始的 `scale` 上限。`unit` 和 `decimals` 决定数值单位和小数位数。`url` 指向对应的项目或笔记。

## 发布笔记

`posts.json` 中的 `title`、`excerpt`、`publishedAt`、`tags` 分别为标题、摘要、日期和标签。日期使用 YYYY-MM-DD，首页展示最新四篇。按段落将纯文本写进 `body` 数组可生成 `/blog/<slug>`，仅有摘要的笔记仍可显示在列表中。

选择相关项目或填写 `projectSlug` 后，正文底部会显示项目入口。站内项目案例会自动列出关联笔记。更改项目标识时应同时更新相应笔记。

## 管理和验证

`/admin` 可以编辑个人资料、项目、笔记和技术栈。站点自述、实习状态和教育经历在 `site.json` 修改。编辑器通过服务端的 `ADMIN_PASSWORD` 验证保存请求。配置 `GITHUB_REPO`、`GITHUB_TOKEN` 和可选的 `GITHUB_BRANCH` 后，保存会直接向目标分支提交 JSON。分支默认是 main。令牌仅配置在服务端。

本地修改后运行 `npm run lint`、`npm test` 和 `npm run build`。发布前检查站内详情页、移动排版和公开资料，再按[部署与验收](deployment.md)核对生产版本。
