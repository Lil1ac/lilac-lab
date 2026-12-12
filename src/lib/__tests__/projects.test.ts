import { describe, expect, it } from "vitest";
import { featuredProjects, getCaseStudy, hasCaseStudy, projectPath, projects } from "../../data/projects";
import { validateContentPayload } from "../admin/validateContent";
import { buildActivityFeed } from "../content";

describe("项目展示", () => {
  it("项目数据可以从后台保存，首页只列精选项目", () => {
    expect(validateContentPayload("content/projects.json", projects)).toBe(true);
    expect(featuredProjects).toEqual(projects.filter((item) => item.featured));
  });

  it("未公开源码的案例不需要仓库地址，只有摘要的项目跳转到仓库", () => {
    const item = { ...projects[0], href: "", details: ["第一段"] };
    expect(hasCaseStudy(item)).toBe(true);
    expect(projectPath(item)).toBe(`/projects/${item.slug}`);
    expect(validateContentPayload("content/projects.json", [item])).toBe(true);
    expect(validateContentPayload("content/projects.json", [{ ...item, details: [" "] }])).toBe(false);
    expect(projectPath({ ...item, href: "https://example.com", details: [] })).toBe("https://example.com");
  });

  it("项目与笔记的活动链接指向相应正文", () => {
    for (const item of projects.filter(hasCaseStudy)) {
      expect(getCaseStudy(item.slug)).toEqual(item);
    }
    expect(getCaseStudy("")).toBeUndefined();
    const project = { ...projects[0], details: ["介绍"] };
    const post = { slug: "note", body: ["正文"], title: "标题", excerpt: "摘要", tags: [], publishedAt: "2026-12-12" };
    const feed = buildActivityFeed({ projects: [project], posts: [post] });
    expect(feed.map(({ href }) => href)).toContain(`/projects/${project.slug}`);
    expect(feed.map(({ href }) => href)).toContain("/blog/note");
  });

  it("拒绝重复路径和无法渲染的案例字段", () => {
    const item = projects[0];
    expect(validateContentPayload("content/projects.json", [item, item])).toBe(false);
    for (const change of [
      { slug: "x/y" }, { cover: "/art/../file.png" }, { href: "javascript:void(0)" },
      { details: [false] }, { result: 3 }, { category: [] }
    ]) {
      expect(validateContentPayload("content/projects.json", [{ ...item, ...change }])).toBe(false);
    }
  });
});
