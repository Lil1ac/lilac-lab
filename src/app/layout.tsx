import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${profile.handle} · ${profile.directions.join(" & ")}`, template: `%s · ${profile.handle}` },
  description: profile.status.replaceAll("\n", " ")
};

// 在首帧前恢复用户选过的配色。禁用本地存储时仍能浏览及切换。
const restoreTheme = `try{if(localStorage.getItem('lilac-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" className={GeistSans.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body id="top">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
