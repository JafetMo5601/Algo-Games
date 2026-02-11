import Link from "next/link";
import { ARCHITECTURE } from "@/lib/data/architecture";

export default function ArchitectureListPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-foreground">Architecture</h1>
      <p className="mt-2 text-muted">
        Feature-based, layered, repository, Server/Client composition, and
        Suspense boundaries.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {ARCHITECTURE.map((arch) => (
          <li key={arch.slug}>
            <Link
              href={`/learn/architecture/${arch.slug}`}
              className="block rounded-xl border border-border bg-surface p-5 transition hover:border-accent hover:bg-surface-hover"
            >
              <h2 className="font-semibold text-foreground">{arch.title}</h2>
              <p className="mt-1 text-sm text-muted">{arch.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
