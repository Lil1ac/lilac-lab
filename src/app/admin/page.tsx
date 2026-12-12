import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { availability, education } from "@/data/siteContent";

const modules = [
  {
    title: "个人资料",
    file: "content/profile.json",
    href: "/admin/profile",
    preview: "/",
    summary: `${profile.links.length} 个公开链接`,
    description: "昵称、站点名称、首页介绍、技术方向与公开链接。"
  },
  {
    title: "项目",
    file: "content/projects.json",
    href: "/admin/projects",
    preview: "/projects",
    summary: `${projects.length} 个项目`,
    description: "设置首页精选项目，编辑分类、封面、项目详情和评测结果。"
  },
  {
    title: "笔记",
    file: "content/posts.json",
    href: "/admin/posts",
    preview: "/blog",
    summary: `${posts.length} 篇笔记`,
    description: "编辑笔记标题、摘要、正文、标签和发布日期。"
  },
  {
    title: "技术栈",
    file: "content/skills.json",
    href: "/admin/skills",
    preview: "/about",
    summary: `${skills.length} 个分组`,
    description: "整理首页与简历共用的技能分组、实践说明和常用工具。"
  }
];

export default function AdminPage() {
  return (
    <PageShell title="内容管理" description="保存会直接提交到配置的 GitHub 分支。重新部署或同步到本地后，才能看到更新。">
      <section className="grid gap-4 md:grid-cols-2" aria-label="可编辑内容">
        {modules.map((module) => (
          <article key={module.file} className="panel rounded-lg p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-semibold text-cyan-50">{module.title}</h2>
              <span className="text-sm text-slate-300">{module.summary}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{module.description}</p>
            <code className="mt-4 block break-all text-xs text-cyan-200/80">{module.file}</code>
            <div className="mt-6 flex gap-3">
              <Link href={module.href} className="rounded-md bg-cyan-100 px-4 py-2 text-sm text-slate-950">
                编辑{module.title}
              </Link>
              <Link href={module.preview} className="rounded-md border border-cyan-100/20 px-4 py-2 text-sm text-cyan-100">
                查看页面<span className="sr-only">（{module.title}）</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="mt-8 text-sm leading-7 text-slate-300">
        <h2 className="mb-2 text-lg font-semibold text-cyan-50">其他站点内容</h2>
        <p>求职状态{availability && `（${availability}）`}、简历摘要和 {education.length} 段教育经历请在 <code>content/site.json</code> 中修改。首页的对照实验放在 <code>content/experiments.json</code> 里。</p>
      </section>
    </PageShell>
  );
}
