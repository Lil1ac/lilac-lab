import { PageShell } from "@/components/site/PageShell";
import { ProjectArchive } from "@/components/ProjectArchive";

export const metadata = { title: "全部项目" };

export default function ProjectsPage() {
  return (
    <PageShell title="全部项目">
      <ProjectArchive />
    </PageShell>
  );
}
