import Link from "next/link";
import { getPatternBySlug } from "@/lib/data/patterns";
import { getCompletedLessons } from "@/app/actions/progress";
import { CompleteButton } from "@/components/client/CompleteButton";
import { PatternDemo } from "@/components/client/patterns/PatternDemo";

export default async function PatternModalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) return null;
  const completed = await getCompletedLessons();
  const lessonId = `pattern:${pattern.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-xl border border-border bg-surface p-6 shadow-xl">
        <Link
          href="/learn/patterns"
          className="text-sm text-muted hover:text-foreground"
        >
          ← Close
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{pattern.title}</h1>
        <p className="mt-2 text-muted">{pattern.description}</p>
        <section className="mt-6">
          <PatternDemo slug={pattern.slug} />
        </section>
        <div className="mt-6">
          <CompleteButton lessonId={lessonId} completed={isCompleted} />
        </div>
      </div>
    </div>
  );
}
