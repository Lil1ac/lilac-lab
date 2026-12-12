import { PageShell } from "@/components/site/PageShell";
import { PostCard } from "@/components/cards/PostCard";
import { posts } from "@/data/posts";

export const metadata = { title: "技术笔记" };

export default function BlogPage() {
  return (
    <PageShell title="技术笔记">
      <div className="post-list">
        {posts.map((post) => <PostCard key={post.slug} post={post} heading="h2" />)}
      </div>
    </PageShell>
  );
}
