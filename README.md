# Algo-Games

Next.js app to learn algorithms, design patterns, and software architecture. Built to demonstrate advanced Next.js concepts.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Next.js concepts demonstrated

- **Server Components (RSC) + App Router** — List and theory pages are RSC by default.
- **Server/Client composition** — `"use client"` only on visualizers, demos, and buttons; RSC pass data.
- **Streaming + Suspense + loading.js** — `app/loading.tsx`, `app/learn/loading.tsx`, and `<Suspense>` around visualizers.
- **Server Actions** — `app/actions/progress.ts`: `completeLesson`, `getCompletedLessons` with `revalidatePath`.
- **Parallel routes** — `app/learn/layout.tsx` with `@main` and `@sidebar` slots.
- **Intercepting routes** — `(.)algorithms/[slug]`, `(.)patterns/[slug]`, `(.)architecture/[slug]` for modal detail when navigating from list; full page when opening URL directly.

## Content

- **5 algorithms:** Binary Search, Quick Sort, BFS, Merge Sort, Fibonacci (DP), each with step-by-step visualization.
- **5 design patterns:** Strategy, Observer, Singleton, Factory, State, with short demos.
- **5 architecture topics:** Feature-based, Layered, Repository, Server/Client composition, Suspense boundaries.

Progress is stored in cookies and reflected in the sidebar (Server Actions + revalidation).
