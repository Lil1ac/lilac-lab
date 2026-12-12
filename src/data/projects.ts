import projectsContent from "../../content/projects.json";
import type { Project } from "@/lib/types";

export const projects: Project[] = projectsContent;
export const featuredProjects = projects.filter((project) => project.featured);

// 只有写了正文的项目才创建站内详情，其余项目直接链接到公开仓库。
export function hasCaseStudy(project: Project): project is Project & { details: string[] } {
  return project.details?.some((paragraph) => paragraph.trim().length > 0) ?? false;
}

export function projectPath(project: Project) {
  return hasCaseStudy(project) ? `/projects/${project.slug}` : project.href;
}

export function getCaseStudy(slug: string) {
  return projects.filter(hasCaseStudy).find((project) => project.slug === slug);
}
