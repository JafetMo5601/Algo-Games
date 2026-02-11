import { notFound } from "next/navigation";
import Link from "next/link";
import { getPatternBySlug } from "@/lib/data/patterns";
import { getCompletedLessons } from "@/app/actions/progress";
import { CompleteButton } from "@/components/client/CompleteButton";
import { PatternDemo } from "@/components/client/patterns/PatternDemo";

export default async function PatternDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) notFound();
  const completed = await getCompletedLessons();
  const lessonId = `pattern:${pattern.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="p-8">
      <Link
        href="/learn/patterns"
        className="text-sm text-muted hover:text-foreground"
      >
        ← Design Patterns
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-foreground">{pattern.title}</h1>
      <p className="mt-2 text-muted">{pattern.description}</p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">Demo</h2>
        <div className="mt-3">
          <PatternDemo slug={pattern.slug} />
        </div>
      </section>

      <div className="mt-8">
        <CompleteButton lessonId={lessonId} completed={isCompleted} />
      </div>
    </div>
  );
}
