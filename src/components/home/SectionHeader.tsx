import Link from "next/link";
import { ArrowRight, BookOpen, FolderCode, Layers } from "lucide-react";

const icons = { projects: FolderCode, notes: BookOpen, skills: Layers };
type Props = { kind: keyof typeof icons; title: string; linkText: string; href: string };

export function SectionHeader({ kind, title, linkText, href }: Props) {
  const Icon = icons[kind];

  return (
    <div className="section-title">
      <h2><Icon size={26} aria-hidden="true" />{title}</h2>
      <Link href={href}>{linkText} <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  );
}
