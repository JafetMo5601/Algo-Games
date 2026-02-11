import { getCompletedLessons } from "@/app/actions/progress";
import Link from "next/link";
import { ARCHITECTURE } from "@/lib/data/architecture";

export default async function SidebarArchitecture() {
  const completed = await getCompletedLessons();
  const count = ARCHITECTURE.filter((a) =>
    completed.includes(`arch:${a.slug}`)
  ).length;

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-3 text-sm">
      <p className="font-medium text-foreground">Your progress</p>
      <ul className="mt-2 space-y-1 text-muted">
        <li>Architecture: {count}/{ARCHITECTURE.length}</li>
      </ul>
      <Link href="/learn/architecture" className="mt-3 block text-accent hover:underline">
        View all →
      </Link>
    </div>
  );
}
