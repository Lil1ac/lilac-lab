import postsContent from "../../content/posts.json";
import type { Post } from "@/lib/types";

export const posts: Post[] = [...postsContent].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

// 列表和静态路由共用判断，避免只有摘要的旧笔记跳到空白页。
export function hasPostBody(post: Post): post is Post & { body: string[] } {
  return post.body?.some((paragraph) => paragraph.trim().length > 0) ?? false;
}

export function getPublishedPost(slug: string) {
  const post = posts.find((entry) => entry.slug === slug);
  return post && hasPostBody(post) ? post : undefined;
}
