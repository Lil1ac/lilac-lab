# 部署与验收

[GitHub 仓库](https://github.com/Lil1ac/lilac-lab) 的发布分支是 `main`。Vercel 项目为 `lilac-lab`，正式域名为 [lilac-lab.vercel.app](https://lilac-lab.vercel.app/)。

## 发布前

1. 查看 `git status --short` 和待提交的差异，确认新增的内容文件与 `public/art` 中的封面一并提交。只发布已确认的公开资料，排除个人简历原件、环境变量、本地备份、调试日志与测试截图。
2. 在干净的工作目录中安装锁文件指定的依赖并验证构建。

```sh
npm ci
npm run lint
npm test
npm run build
```

3. 用 `npm start` 预览构建。检查项目与笔记的关联、三组对照实验和简历打印效果。

## 发布

将核对过的提交推送到 GitHub 的 `main` 分支。记录 `git rev-parse HEAD` 的结果，核对 GitHub 上的提交与本地一致。

查看 Vercel 的生产部署记录。如果该提交已触发部署，等待部署完成。若没有自动部署，在该提交的干净副本中确认 Vercel CLI 所属团队和项目，再发布到现有项目。

```sh
npx vercel link --project lilac-lab
npx vercel deploy --prod
```

公开页面依赖本地 JSON 和静态资源。只有后台写入 GitHub 时需要额外的[服务端配置](content-guide.md#管理和验证)。部署验收无需通过后台提交测试数据。

## 线上检查

- 核对生产部署状态与正式域名指向，打开首页查看最新内容，切换项目记忆、评测调度和深分页三组实验。
- 从项目目录进入 [Kazami](https://lilac-lab.vercel.app/projects/kazami)，检查循环下标演示与相关笔记链接。从笔记页返回对应项目。
- 打开[公开简历](https://lilac-lab.vercel.app/about)，检查教育经历与求职状态，使用 A4 打印预览检查分页。
- 检查手机布局、深浅主题、插图加载，以及无效地址是否返回 404。

若新版本出现问题，可在 Vercel 将正式域名切回上一次可用的生产部署。随后在 GitHub 通过修复或回退提交使发布分支与预期版本一致。
