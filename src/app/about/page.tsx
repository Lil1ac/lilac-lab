import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile, github } from "@/data/profile";
import { featuredProjects, projectPath } from "@/data/projects";
import { availability, bio, education } from "@/data/siteContent";
import { skills } from "@/data/skills";
import { PrintButton } from "./PrintButton";

export const metadata = { title: "个人简历", description: bio };

export default function AboutPage() {
  return (
    <main className="wrap resume">
      <header>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.directions.join(" & ")}</p>
        </div>
        <PrintButton />
      </header>
      <div className="resume-links">
        {availability && <span className="available">{availability}</span>}
        <span>{profile.location}</span>
        {github && <a href={github.href}>{github.href.replace("https://", "")} <ArrowUpRight size={15} /></a>}
      </div>
      <p>{bio}</p>
      <section>
        <h2>教育经历</h2>
        <div>
          {education.map((item) => (
            <div className="degree" key={item.school}>
              <h3>{item.school} <span>{item.period}</span></h3>
              <p>{item.degree}</p>
              <p>{item.extra}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>项目经历</h2>
        <div>
          {featuredProjects.map((project) => (
            <div key={project.slug}>
              <h3><Link href={projectPath(project)}>{project.title}<ArrowUpRight size={16} /></Link></h3>
              <p>{project.description}</p>
              {project.result && <p>{project.result}</p>}
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>技术栈</h2>
        <div>
          {skills.map((skill) => (
            <div className="skill" key={skill.group}>
              <h3>{skill.group}</h3>
              <p>{skill.focus}</p>
              <p>{skill.items.join(" / ")}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
