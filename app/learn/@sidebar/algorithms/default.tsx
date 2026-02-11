import { getCompletedLessons } from "@/app/actions/progress";
import Link from "next/link";
import { ALGORITHMS } from "@/lib/data/algorithms";

export default async function SidebarAlgorithms() {
  const completed = await getCompletedLessons();
  const algoCount = ALGORITHMS.filter((a) =>
    completed.includes(`algo:${a.slug}`)
  ).length;

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-3 text-sm">
      <p className="font-medium text-foreground">Your progress</p>
      <ul className="mt-2 space-y-1 text-muted">
        <li>
          Algorithms: {algoCount}/{ALGORITHMS.length}
        </li>
      </ul>
      <Link
        href="/learn/algorithms"
        className="mt-3 block text-accent hover:underline"
      >
        View all →
      </Link>
    </div>
  );
}
