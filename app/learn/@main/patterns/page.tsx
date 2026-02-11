import Link from "next/link";
import { PATTERNS } from "@/lib/data/patterns";

export default function PatternsListPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-foreground">Design Patterns</h1>
      <p className="mt-2 text-muted">
        Learn Strategy, Observer, Singleton, Factory, and State with code and
        demos.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {PATTERNS.map((pattern) => (
          <li key={pattern.slug}>
            <Link
              href={`/learn/patterns/${pattern.slug}`}
              className="block rounded-xl border border-border bg-surface p-5 transition hover:border-accent hover:bg-surface-hover"
            >
              <h2 className="font-semibold text-foreground">{pattern.title}</h2>
              <p className="mt-1 text-sm text-muted">{pattern.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
