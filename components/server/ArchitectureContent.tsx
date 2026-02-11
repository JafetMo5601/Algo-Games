import type { ArchitectureSlug } from "@/lib/data/architecture";

export function ArchitectureContent({ slug }: { slug: ArchitectureSlug }) {
  switch (slug) {
    case "feature-based":
      return (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted">
            The app is organized by domain: <code>app/learn/@main/algorithms/</code>,{" "}
            <code>patterns/</code>, <code>architecture/</code>. Each has its own
            components and data in <code>lib/data/</code>.
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-surface-hover/50 p-3 text-xs">
{`app/
  learn/
    @main/
      algorithms/
      patterns/
      architecture/
lib/
  data/
    algorithms.ts
    patterns.ts
    architecture.ts`}
          </pre>
        </div>
      );
    case "layered":
      return (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted">
            UI (React components) → Application (Server Actions in{" "}
            <code>app/actions/</code>) → Domain (pure logic in <code>lib/algorithms/</code>,{" "}
            <code>lib/progress/</code>).
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-surface-hover/50 p-3 text-xs">
{`Layer 1: UI        → components/, app/**/page.tsx
Layer 2: App        → app/actions/progress.ts
Layer 3: Domain     → lib/algorithms/, lib/progress/repository.ts`}
          </pre>
        </div>
      );
    case "repository":
      return (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted">
            <code>ProgressRepository</code> in <code>lib/progress/repository.ts</code>{" "}
            abstracts where completed lessons are stored. Server Actions use it;
            currently backed by cookies, later can swap to DB.
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-surface-hover/50 p-3 text-xs">
{`createProgressRepository(getCookie, setCookie)
  → getCompleted(): Promise<LessonId[]>
  → addCompleted(id): Promise<LessonId[]>
  → setCompleted(ids): Promise<void>`}
          </pre>
        </div>
      );
    case "server-client-composition":
      return (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted">
            Server Components (pages, layouts) fetch data and pass serializable
            props to Client Components. Only interactive pieces use{" "}
            <code>&quot;use client&quot;</code> (visualizers, buttons, demos).
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-surface-hover/50 p-3 text-xs">
{`// Server (RSC)
const completed = await getCompletedLessons();
return <CompleteButton lessonId={id} completed={completed.includes(id)} />;

// Client
&quot;use client&quot;;
export function CompleteButton({ lessonId, completed }) { ... }`}
          </pre>
        </div>
      );
    case "suspense-boundaries":
      return (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted">
            <code>app/loading.tsx</code> and <code>app/learn/loading.tsx</code> provide
            route-level loading UI (Suspense). Heavy visualizers are wrapped in{" "}
            <code>&lt;Suspense&gt;</code> in <code>AlgorithmVisualizer</code> so the
            shell renders first.
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-surface-hover/50 p-3 text-xs">
{`app/loading.tsx         → global spinner
app/learn/loading.tsx    → learn section spinner
<Suspense fallback={...}>
  <Viz />
</Suspense>`}
          </pre>
        </div>
      );
    default:
      return <p className="text-muted">No content.</p>;
  }
}
