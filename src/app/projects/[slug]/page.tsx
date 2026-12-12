import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { hasPostBody, posts } from "@/data/posts";
import { Tags } from "@/components/cards/ProjectCard";
import { getCaseStudy, hasCaseStudy, projects } from "@/data/projects";
import { PatchExample } from "@/components/PatchExample";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.filter(hasCaseStudy).map(({ slug }) => ({ slug }));
}

async function readCase({ params }: Props) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const project = await readCase(props);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage(props: Props) {
  const project = await readCase(props);
  const notes = posts.filter((post) => post.projectSlug === project.slug && hasPostBody(post));
  return (
    <main className="reading-page wrap">
      <Link className="back-link" href="/projects"><ArrowLeft size={16} /> 全部项目</Link>
      <article>
        {project.cover && <Image className="case-art" src={project.cover} width={1080} height={432} alt="" priority unoptimized />}
        <h1>{project.title}</h1>
        <div className="case-meta">
          <Tags items={project.tags} />
          {project.href && <a href={project.href}>查看源码 <ArrowUpRight size={16} /></a>}
        </div>
        {/* 只解析纯文本小标题，旧版的逐段正文仍然可以直接使用。 */}
        {project.details.map((paragraph, index) => paragraph === "[循环下标演示]"
          ? <PatchExample key={index} />
          : paragraph.startsWith("## ")
          ? <h2 className="case-heading" key={index}>{paragraph.slice(3)}</h2>
          : <p key={index}>{paragraph}</p>
        )}
        {project.result && <aside className="result"><h2>测试结果</h2><p>{project.result}</p></aside>}
      </article>
      {notes.length > 0 && (
        <section className="related">
          <h2>相关笔记</h2>
          {notes.map((note) => (
            <Link key={note.slug} href={`/blog/${note.slug}`}>{note.title} <ArrowRight size={16} /></Link>
          ))}
        </section>
      )}
    </main>
  );
}
