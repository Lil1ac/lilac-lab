import type { Post, Project } from "./types";
import { projectPath } from "../data/projects";
import { hasPostBody } from "../data/posts";

type ContentInput = {
  projects: Project[];
  posts: Post[];
};

export function buildActivityFeed({ projects, posts }: ContentInput) {
  return [
    ...projects.map((project) => ({
      id: `project-${project.slug}`,
      type: "project" as const,
      label: project.title,
      href: projectPath(project),
      date: project.updatedAt
    })),
    ...posts.map((post) => ({
      id: `post-${post.slug}`,
      type: "post" as const,
      label: post.title,
      href: hasPostBody(post) ? `/blog/${post.slug}` : "/blog",
      date: post.publishedAt
    }))
  ]
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
    .slice(0, 6);
}
