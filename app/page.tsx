import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <header className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Algo-Games
          </h1>
          <p className="mt-3 text-lg text-muted">
            Learn algorithms, design patterns, and software architecture through
            interactive visualizations.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-3">
          <Link
            href="/learn/algorithms"
            className="group rounded-xl border border-border bg-surface p-6 transition hover:border-accent hover:bg-surface-hover"
          >
            <h2 className="text-xl font-semibold text-foreground group-hover:text-accent">
              Algorithms
            </h2>
            <p className="mt-2 text-sm text-muted">
              Binary Search, Quick Sort, BFS, Merge Sort, Fibonacci DP. Step by
              step with visualizations.
            </p>
          </Link>

          <Link
            href="/learn/patterns"
            className="group rounded-xl border border-border bg-surface p-6 transition hover:border-accent hover:bg-surface-hover"
          >
            <h2 className="text-xl font-semibold text-foreground group-hover:text-accent">
              Design Patterns
            </h2>
            <p className="mt-2 text-sm text-muted">
              Strategy, Observer, Singleton, Factory, State. See them in action
              with code and demos.
            </p>
          </Link>

          <Link
            href="/learn/architecture"
            className="group rounded-xl border border-border bg-surface p-6 transition hover:border-accent hover:bg-surface-hover"
          >
            <h2 className="text-xl font-semibold text-foreground group-hover:text-accent">
              Architecture
            </h2>
            <p className="mt-2 text-sm text-muted">
              Feature-based, layered, repository, Server/Client composition,
              Suspense boundaries.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
