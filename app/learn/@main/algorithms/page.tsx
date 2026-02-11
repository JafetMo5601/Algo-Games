import Link from "next/link";
import { ALGORITHMS } from "@/lib/data/algorithms";

export default function AlgorithmsListPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-foreground">Algorithms</h1>
      <p className="mt-2 text-muted">
        Click a card to open the lesson. Use the visualization to see each step.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {ALGORITHMS.map((algo) => (
          <li key={algo.slug}>
            <Link
              href={`/learn/algorithms/${algo.slug}`}
              className="block rounded-xl border border-border bg-surface p-5 transition hover:border-accent hover:bg-surface-hover"
            >
              <h2 className="font-semibold text-foreground">{algo.title}</h2>
              <p className="mt-1 text-sm text-muted">{algo.description}</p>
              <p className="mt-2 text-xs text-accent">{algo.complexity}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
