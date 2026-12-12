import { describe, expect, it } from "vitest";
import { getPublishedPost, hasPostBody, posts } from "../../data/posts";
import { validateContentPayload } from "../admin/validateContent";
import type { Post } from "../types";

const entry: Post = {
  slug: "example",
  title: "笔记",
  excerpt: "摘要",
  publishedAt: "2026-12-12",
  tags: []
};

describe("笔记内容", () => {
  it("同一地址只对应一篇笔记，关联项目使用字符串标识", () => {
    expect(validateContentPayload("content/posts.json", posts)).toBe(true);
    expect(validateContentPayload("content/posts.json", [entry, entry])).toBe(false);
    expect(validateContentPayload("content/posts.json", [{ ...entry, projectSlug: 1 }])).toBe(false);
    expect(validateContentPayload("content/posts.json", [{ ...entry, slug: "nested/note" }])).toBe(false);
  });

  it("允许不含正文的旧索引，但不为它们提供详情链接", () => {
    expect(validateContentPayload("content/posts.json", [entry])).toBe(true);
    expect(hasPostBody(entry)).toBe(false);
    expect(hasPostBody({ ...entry, body: [] })).toBe(false);
    expect(hasPostBody({ ...entry, body: ["  ", ""] })).toBe(false);
  });

  it("仅接受字符串段落数组", () => {
    const valid = { ...entry, body: ["第一段", "第二段"] };
    expect(validateContentPayload("content/posts.json", [valid])).toBe(true);
    expect(hasPostBody(valid)).toBe(true);
    for (const body of [null, "一段", ["一段", 42]]) {
      expect(validateContentPayload("content/posts.json", [{ ...entry, body }])).toBe(false);
    }
  });

  it("每篇正文都可通过唯一的 slug 读取，未知地址没有匹配项", () => {
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
    for (const post of posts.filter(hasPostBody)) {
      expect(getPublishedPost(post.slug)).toEqual(post);
    }
    expect(getPublishedPost("")).toBeUndefined();
  });
});
