import Link from "next/link";
import { getAlgorithmBySlug } from "@/lib/data/algorithms";
import { getCompletedLessons } from "@/app/actions/progress";
import { AlgorithmVisualizer } from "@/components/client/AlgorithmVisualizer";
import { CompleteButton } from "@/components/client/CompleteButton";
import type { AlgorithmSlug } from "@/lib/data/algorithms";

export default async function AlgorithmModalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const algo = getAlgorithmBySlug(slug);
  if (!algo) return null;
  const completed = await getCompletedLessons();
  const lessonId = `algo:${algo.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-xl border border-border bg-surface p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <Link
            href="/learn/algorithms"
            className="text-sm text-muted hover:text-foreground"
          >
            ← Close
          </Link>
          <Link
            href={`/learn/algorithms/${slug}`}
            className="text-sm text-accent hover:underline"
          >
            Open full page →
          </Link>
        </div>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{algo.title}</h1>
        <p className="mt-2 text-muted">{algo.description}</p>
        <p className="mt-1 text-sm text-accent">{algo.complexity}</p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold text-foreground">Visualization</h2>
          <div className="mt-3">
            <AlgorithmVisualizer slug={algo.slug as AlgorithmSlug} />
          </div>
        </section>

        <div className="mt-6">
          <CompleteButton lessonId={lessonId} completed={isCompleted} />
        </div>
      </div>
    </div>
  );
}
