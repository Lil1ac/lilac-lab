import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hasPostBody } from "@/data/posts";
import type { Post } from "@/lib/types";

export function PostCard({ post, heading: Heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  const readable = hasPostBody(post);
  const content = (
    <>
      <time dateTime={post.publishedAt}>{post.publishedAt.replaceAll("-", ".")}</time>
      <div>
        <Heading>{post.title}</Heading>
        <p>{post.excerpt}</p>
      </div>
      {readable && <ArrowUpRight size={19} aria-hidden="true" />}
    </>
  );

  return readable
    ? <Link href={`/blog/${post.slug}`} className="post">{content}</Link>
    : <article className="post">{content}</article>;
}
