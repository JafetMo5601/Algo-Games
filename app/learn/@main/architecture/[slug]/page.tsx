import { notFound } from "next/navigation";
import Link from "next/link";
import { getArchitectureBySlug } from "@/lib/data/architecture";
import { getCompletedLessons } from "@/app/actions/progress";
import { CompleteButton } from "@/components/client/CompleteButton";
import { ArchitectureContent } from "@/components/server/ArchitectureContent";

export default async function ArchitectureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const arch = getArchitectureBySlug(slug);
  if (!arch) notFound();
  const completed = await getCompletedLessons();
  const lessonId = `arch:${arch.slug}`;
  const isCompleted = completed.includes(lessonId);

  return (
    <div className="p-8">
      <Link
        href="/learn/architecture"
        className="text-sm text-muted hover:text-foreground"
      >
        ← Architecture
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-foreground">{arch.title}</h1>
      <p className="mt-2 text-muted">{arch.description}</p>

      <section className="mt-8">
        <ArchitectureContent slug={arch.slug} />
      </section>

      <div className="mt-8">
        <CompleteButton lessonId={lessonId} completed={isCompleted} />
      </div>
    </div>
  );
}
