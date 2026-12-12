import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";

export default function NotFound() {
  return (
    <PageShell title="页面不存在" description="这个地址没有对应的内容。">
      <Link href="/" className="button primary">返回首页</Link>
    </PageShell>
  );
}
