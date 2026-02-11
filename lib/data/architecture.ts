export type ArchitectureSlug =
  | "feature-based"
  | "layered"
  | "repository"
  | "server-client-composition"
  | "suspense-boundaries";

export interface ArchitectureMeta {
  slug: ArchitectureSlug;
  title: string;
  description: string;
}

export const ARCHITECTURE: ArchitectureMeta[] = [
  {
    slug: "feature-based",
    title: "Feature-based / Modular",
    description: "Structure by domain: algorithms/, patterns/, architecture/ with their own components.",
  },
  {
    slug: "layered",
    title: "Layered",
    description: "UI (React) → Application (Server Actions) → Domain (algorithms, rules).",
  },
  {
    slug: "repository",
    title: "Repository",
    description: "Abstraction for user progress; Server Actions use the repository.",
  },
  {
    slug: "server-client-composition",
    title: "Server/Client Composition",
    description: "RSC wrap Client Components and pass serializable data.",
  },
  {
    slug: "suspense-boundaries",
    title: "Suspense / Streaming Boundaries",
    description: "Where loading.js and Suspense boundaries live in the app.",
  },
];

export function getArchitectureBySlug(
  slug: string
): ArchitectureMeta | undefined {
  return ARCHITECTURE.find((a) => a.slug === slug);
}
