import type { ReactNode } from "react";

export function PageShell({ title, description, children }: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <main className="wrap page-shell">
      <header className="page-heading">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      {children}
    </main>
  );
}
