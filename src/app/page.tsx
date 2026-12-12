import Image from "next/image";
import Link from "next/link";
import { ArrowDown, FileText, MapPin } from "lucide-react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { PostCard } from "@/components/cards/PostCard";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Experiments } from "@/components/home/Experiments";
import { skills } from "@/data/skills";
import { posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { featuredProjects, projects } from "@/data/projects";
import { availability } from "@/data/siteContent";

export default function HomePage() {
  return (
    <main className="wrap home">
      <section className="hero" aria-labelledby="profile-name">
        <div className="intro">
          <div className="presence">
            {availability && <span className="available">{availability}</span>}
            <span><MapPin size={15} aria-hidden="true" />{profile.location}</span>
          </div>
          <h1 id="profile-name">{profile.name}</h1>
          <p className="role">{profile.directions.join(" & ")}</p>
          <p className="summary">{profile.status}</p>
          <div className="actions">
            <a className="button primary" href={featuredProjects.length ? "#projects" : "/projects"}>
              查看项目 <ArrowDown size={17} />
            </a>
            <Link className="button secondary" href="/about"><FileText size={17} /> 个人简历</Link>
          </div>
        </div>
        <div className="scene" aria-hidden="true">
          <Image src="/art/hero.webp" alt="" width={1200} height={800} priority unoptimized />
        </div>
      </section>

      {featuredProjects.length > 0 && <section id="projects" className="home-section">
        <SectionHeader kind="projects" title="代表项目" linkText={`全部 ${projects.length} 个项目`} href="/projects" />
        <div className="showcase">
          {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>}

      <Experiments />
      <div className="home-section reading-corner">
        {posts.length > 0 && (
          <section>
            <SectionHeader kind="notes" title="技术笔记" linkText="全部笔记" href="/blog" />
            <div className="post-list">
              {posts.slice(0, 4).map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          </section>
        )}
        {/* 与简历共用技能分组，避免两处的工具和实践说明不一致。 */}
        {skills.length > 0 && (
          <section>
            <SectionHeader kind="skills" title="技术栈" linkText="查看简历" href="/about" />
            <div className="skill-list">
              {skills.map(({ group, focus, items }) => (
                <div key={group}>
                  <h3>{group}</h3>
                  <p>{focus}</p>
                  <p>{items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
