import { describe, expect, it } from "vitest";
import { buildActivityFeed } from "../content";
import type { Post, Project } from "../types";

const projects: Project[] = [
  {
    slug: "project",
    title: "Project",
    description: "Project description",
    tags: ["Next.js"],
    featured: true,
    updatedAt: "2026-04-20",
    href: "/projects"
  }
];

const posts: Post[] = [
  {
    slug: "post",
    title: "Post",
    excerpt: "Post excerpt",
    publishedAt: "2026-04-25",
    tags: ["Design"]
  }
];

describe("content helpers", () => {
  it("builds recent activity feed", () => {
    expect(buildActivityFeed({ projects, posts }).map((item) => item.label)).toEqual(["Post", "Project"]);
  });

  it("limits recent activity feed to six entries", () => {
    const manyPosts = Array.from({ length: 7 }, (_, index): Post => {
      const day = String(index + 1).padStart(2, "0");

      return {
        slug: `post-${index}`,
        title: `Post ${index}`,
        excerpt: "Post excerpt",
        publishedAt: `2026-05-${day}`,
        tags: ["Design"]
      };
    });

    expect(buildActivityFeed({ projects: [], posts: manyPosts })).toHaveLength(6);
  });

  it("builds feed item type, href, label, and date", () => {
    expect(buildActivityFeed({ projects, posts })).toEqual([
      {
        id: "post-post",
        type: "post",
        label: "Post",
        href: "/blog",
        date: "2026-04-25"
      },
      {
        id: "project-project",
        type: "project",
        label: "Project",
        href: "/projects",
        date: "2026-04-20"
      }
    ]);
  });
});
