import { getCompletedLessons } from "@/app/actions/progress";
import Link from "next/link";
import { ALGORITHMS } from "@/lib/data/algorithms";
import { PATTERNS } from "@/lib/data/patterns";
import { ARCHITECTURE } from "@/lib/data/architecture";

export default async function SidebarDefault() {
  const completed = await getCompletedLessons();
  const algoCount = ALGORITHMS.filter((a) =>
    completed.includes(`algo:${a.slug}`)
  ).length;
  const patternCount = PATTERNS.filter((p) =>
    completed.includes(`pattern:${p.slug}`)
  ).length;
  const archCount = ARCHITECTURE.filter((a) =>
    completed.includes(`arch:${a.slug}`)
  ).length;

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-3 text-sm">
      <p className="font-medium text-foreground">Your progress</p>
      <ul className="mt-2 space-y-1 text-muted">
        <li>
          Algorithms: {algoCount}/{ALGORITHMS.length}
        </li>
        <li>
          Patterns: {patternCount}/{PATTERNS.length}
        </li>
        <li>
          Architecture: {archCount}/{ARCHITECTURE.length}
        </li>
      </ul>
      <Link
        href="/learn/algorithms"
        className="mt-3 block text-accent hover:underline"
      >
        Start learning →
      </Link>
    </div>
  );
}
