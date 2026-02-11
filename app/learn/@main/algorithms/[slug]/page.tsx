import { notFound } from "next/navigation";
import Link from "next/link";
import { getAlgorithmBySlug } from "@/lib/data/algorithms";
import { getCompletedLessons } from "@/app/actions/progress";
import { AlgorithmVisualizer } from "@/components/client/AlgorithmVisualizer";
import { CompleteButton } from "@/components/client/CompleteButton";
import type { AlgorithmSlug } from "@/lib/data/algorithms";

export default async function AlgorithmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const algo = getAlgorithmBySlug(slug);
  if (!algo) notFound();
  const completed = await getCompletedLessons();
  const lessonId = `algo:${algo.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="p-8">
      <Link
        href="/learn/algorithms"
        className="text-sm text-muted hover:text-foreground"
      >
        ← Algorithms
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-foreground">{algo.title}</h1>
      <p className="mt-2 text-muted">{algo.description}</p>
      <p className="mt-1 text-sm text-accent">{algo.complexity}</p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">Theory</h2>
        <p className="mt-2 text-sm text-muted">
          Use the controls below to run the algorithm step by step. Watch how
          the indices and values change at each comparison or swap.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold text-foreground">Visualization</h2>
        <div className="mt-3">
          <AlgorithmVisualizer slug={algo.slug as AlgorithmSlug} />
        </div>
      </section>

      <div className="mt-8 flex items-center gap-2">
        <CompleteButton lessonId={lessonId} completed={isCompleted} />
      </div>
    </div>
  );
}
