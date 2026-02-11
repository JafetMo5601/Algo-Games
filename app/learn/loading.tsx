export default function LearnLoading() {
  return (
    <div className="flex flex-1 flex-col p-8">
      <div className="h-8 w-32 animate-pulse rounded bg-surface-hover" />
      <div className="mt-4 h-4 max-w-md animate-pulse rounded bg-surface-hover" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-xl border border-border bg-surface-hover/50"
          />
        ))}
      </div>
    </div>
  );
}
