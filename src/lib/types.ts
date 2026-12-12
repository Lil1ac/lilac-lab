export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  featured: boolean;
  updatedAt: string;
  /** 有站内案例的项目可以不提供公开仓库地址。 */
  href: string;
  category?: string;
  cover?: string;
  details?: string[];
  result?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  /** 旧索引允许只有摘要。正文按自然段存放，不渲染 HTML。 */
  body?: string[];
  /** 可选的相关项目标识，项目移除后笔记仍可独立阅读。 */
  projectSlug?: string;
};

export type SkillGroup = {
  group: string;
  focus: string;
  items: string[];
};
