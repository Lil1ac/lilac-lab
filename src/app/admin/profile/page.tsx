import { ProfileEditor } from "@/components/admin/ProfileEditor";
import { EditorPage } from "../EditorPage";
import { profile } from "@/data/profile";

export default function AdminProfilePage() {
  return (
    <EditorPage title="编辑个人资料" description="维护主页首屏、简历和站点导航中的公开资料。">
      <ProfileEditor initialProfile={profile} />
    </EditorPage>
  );
}
