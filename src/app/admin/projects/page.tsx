import { ProjectsEditor } from "@/components/admin/ProjectsEditor";
import { EditorPage } from "../EditorPage";
import { projects } from "@/data/projects";

export default function AdminProjectsPage() {
  return (
    <EditorPage title="编辑项目" description="展开项目修改内容。有正文的项目会自动生成站内详情页，只有简介的项目直接跳转到公开链接。">
      <ProjectsEditor initialProjects={projects} />
    </EditorPage>
  );
}
