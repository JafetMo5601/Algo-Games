import { ReactNode } from "react";
import Link from "next/link";

export default function LearnLayout({
  main,
  sidebar,
}: {
  main: ReactNode;
  sidebar: ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 border-r border-border bg-surface">
        <div className="sticky top-0 p-4">
          <Link
            href="/"
            className="text-sm font-medium text-muted hover:text-foreground"
          >
            ← Home
          </Link>
          <nav className="mt-6 space-y-1">
            <Link
              href="/learn/algorithms"
              className="block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface-hover hover:text-foreground"
            >
              Algorithms
            </Link>
            <Link
              href="/learn/patterns"
              className="block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface-hover hover:text-foreground"
            >
              Design Patterns
            </Link>
            <Link
              href="/learn/architecture"
              className="block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface-hover hover:text-foreground"
            >
              Architecture
            </Link>
          </nav>
          <div className="mt-8">{sidebar}</div>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">{main}</main>
    </div>
  );
}
