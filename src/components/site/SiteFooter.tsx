import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} {profile.handle}</span>
      {profile.links.map((link) => (
        <a href={link.href} key={link.href}>{link.label} <ArrowUpRight size={15} /></a>
      ))}
      <a href="#top" aria-label="回到顶部"><ArrowUp size={17} /></a>
    </footer>
  );
}
