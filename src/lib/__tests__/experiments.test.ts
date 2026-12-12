import { describe, expect, it } from "vitest";
import experiments from "../../../content/experiments.json";
import { getPublishedPost } from "../../data/posts";
import { getCaseStudy } from "../../data/projects";

describe("首页实验记录", () => {
  it.each(experiments)("$topic 的链接有正文，两组结果在同一张图的刻度内", (experiment) => {
    const { url, scale, values } = experiment;
    expect(url).toMatch(/^\/(blog|projects)\/[^/]+$/);
    const [, section, slug] = url.split("/");
    expect(section === "blog" ? getPublishedPost(slug) : getCaseStudy(slug)).toBeDefined();

    // 避免改了数值却没调刻度，导致页面上的柱形超出图表范围。
    expect(scale).toBeGreaterThan(0);
    expect(values).toHaveLength(2);
    for (const { value } of values) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(scale);
    }
  });
});
