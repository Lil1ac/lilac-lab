"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { github, profile } from "@/data/profile";
import { GithubMark } from "./GithubMark";
import logo from "../../app/icon.svg";

const navigation = [
  { label: "首页", href: "/" },
  { label: "项目", href: "/projects" },
  { label: "笔记", href: "/blog" },
  { label: "简历", href: "/about" }
];

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("lilac-theme", theme);
  } catch {
    // 隐私模式下本次选择仅对当前页面有效。
  }
}

export function SiteHeader() {
  const path = usePathname();

  return (
    <header className="masthead">
      <div className="wrap navbar">
        <Link href="/" className="brand" aria-label={profile.handle + " 首页"}>
          <Image src={logo} alt="" width={34} height={34} unoptimized />
          <span>{profile.handle}</span>
        </Link>
        <nav aria-label="主导航">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href}
              aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          {github && (
            <a href={github.href} target="_blank" rel="noopener noreferrer"
              aria-label="访问 GitHub 主页" title="GitHub" className="github-icon"><GithubMark /></a>
          )}
          <button type="button" className="theme-switch" onClick={toggleTheme}>
            <span className="when-light"><Moon size={21} /><span className="sr-only">切换到深色模式</span></span>
            <span className="when-dark"><Sun size={21} /><span className="sr-only">切换到浅色模式</span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
