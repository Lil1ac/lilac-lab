import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

export function EditorPage({ title, description, children }: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <PageShell title={title} description={description}>
      <Link href="/admin" className="mb-6 inline-flex items-center gap-2 text-sm text-cyan-100">
        <ArrowLeft aria-hidden="true" size={16} /> 返回内容管理
      </Link>
      {children}
    </PageShell>
  );
}
