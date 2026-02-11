import { getCompletedLessons } from "@/app/actions/progress";
import Link from "next/link";
import { PATTERNS } from "@/lib/data/patterns";

export default async function SidebarPatterns() {
  const completed = await getCompletedLessons();
  const count = PATTERNS.filter((p) =>
    completed.includes(`pattern:${p.slug}`)
  ).length;

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-3 text-sm">
      <p className="font-medium text-foreground">Your progress</p>
      <ul className="mt-2 space-y-1 text-muted">
        <li>Patterns: {count}/{PATTERNS.length}</li>
      </ul>
      <Link href="/learn/patterns" className="mt-3 block text-accent hover:underline">
        View all →
      </Link>
    </div>
  );
}
