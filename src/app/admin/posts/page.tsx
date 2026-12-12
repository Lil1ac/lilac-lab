import { PostsEditor } from "@/components/admin/PostsEditor";
import { EditorPage } from "../EditorPage";
import { posts } from "@/data/posts";

export default function AdminPostsPage() {
  return (
    <EditorPage title="编辑笔记" description="每行正文对应一个自然段。只有摘要的笔记会保留在列表中。">
      <PostsEditor initialPosts={posts} />
    </EditorPage>
  );
}
