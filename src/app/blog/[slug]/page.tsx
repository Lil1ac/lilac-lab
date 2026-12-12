import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projectPath, projects } from "@/data/projects";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPost, hasPostBody, posts } from "@/data/posts";

type PostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.filter(hasPostBody).map(({ slug }) => ({ slug }));
}

async function readPost({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: PostPageProps): Promise<Metadata> {
  const post = await readPost(props);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage(props: PostPageProps) {
  const post = await readPost(props);
  const project = projects.find((item) => item.slug === post.projectSlug);
  return (
    <main className="reading-page wrap">
      <Link className="back-link" href="/blog">
        <ArrowLeft size={16} aria-hidden="true" /> 返回笔记
      </Link>
      <article>
        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        <h1>{post.title}</h1>
        {post.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>
      {project && (
        <section className="related">
          <h2>相关项目</h2>
          <Link href={projectPath(project)}>{project.title} <ArrowUpRight size={16} /></Link>
        </section>
      )}
    </main>
  );
}
