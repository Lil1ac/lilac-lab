import { SkillsEditor } from "@/components/admin/SkillsEditor";
import { EditorPage } from "../EditorPage";
import { skills } from "@/data/skills";

export default function AdminSkillsPage() {
  return (
    <EditorPage title="编辑技术栈" description="维护首页与简历共用的技能分组、实践说明和常用工具。">
      <SkillsEditor initialSkills={skills} />
    </EditorPage>
  );
}
