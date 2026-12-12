import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectPath } from "@/data/projects";
import type { Project } from "@/lib/types";

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

export function ProjectCard({ project }: { project: Project }) {
  const path = projectPath(project);
  return (
    <Link className="project-card" href={path}>
      {project.cover && (
        <div className="cover">
          <Image src={project.cover} width={1080} height={432} alt="" unoptimized />
        </div>
      )}
      <div className="card-copy">
        <h3>{project.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
        <p>{project.description}</p>
        <Tags items={project.tags} />
      </div>
    </Link>
  );
}
