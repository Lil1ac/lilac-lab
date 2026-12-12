"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { hasCaseStudy, projectPath, projects } from "@/data/projects";
import { Tags } from "./cards/ProjectCard";

const categories = [...new Set(projects.flatMap((project) => project.category ? [project.category] : []))];

export function ProjectArchive() {
  const [filter, setFilter] = useState("");
  const visible = projects.filter((project) => !filter || filter === project.category);

  return (
    <>
      <div className="filters" role="group" aria-label="筛选项目">
        {["", ...categories].map((category) => (
          <button type="button" key={category} aria-pressed={filter === category}
            onClick={() => setFilter(category)}>{category || "全部"}</button>
        ))}
      </div>
      <div className="archive" aria-live="polite">
        {visible.map((project) => (
          <article className="archive-project" key={project.slug}>
            <div>
              <h2><Link href={projectPath(project)}>{project.title}</Link></h2>
              <p>{project.description}</p>
              <Tags items={project.tags} />
            </div>
            <div className="archive-links">
              {hasCaseStudy(project) && <Link href={projectPath(project)} aria-label={`查看 ${project.title} 项目详情`}>项目详情 <ArrowRight size={16} /></Link>}
              {project.href && <a href={project.href} aria-label={`访问 ${project.title} 的公开链接`}>
                {project.href.startsWith("https://github.com/") ? "GitHub" : "项目链接"} <ArrowUpRight size={16} />
              </a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
