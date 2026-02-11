import Link from "next/link";
import { getArchitectureBySlug } from "@/lib/data/architecture";
import { getCompletedLessons } from "@/app/actions/progress";
import { CompleteButton } from "@/components/client/CompleteButton";
import { ArchitectureContent } from "@/components/server/ArchitectureContent";

export default async function ArchitectureModalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const arch = getArchitectureBySlug(slug);
  if (!arch) return null;
  const completed = await getCompletedLessons();
  const lessonId = `arch:${arch.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-xl border border-border bg-surface p-6 shadow-xl">
        <Link
          href="/learn/architecture"
          className="text-sm text-muted hover:text-foreground"
        >
          ← Close
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{arch.title}</h1>
        <p className="mt-2 text-muted">{arch.description}</p>
        <section className="mt-6">
          <ArchitectureContent slug={arch.slug} />
        </section>
        <div className="mt-6">
          <CompleteButton lessonId={lessonId} completed={isCompleted} />
        </div>
      </div>
    </div>
  );
}
