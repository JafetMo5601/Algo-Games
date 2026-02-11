import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
      <p className="text-muted">The lesson or page you’re looking for doesn’t exist.</p>
      <Link
        href="/"
        className="rounded bg-accent px-4 py-2 text-sm text-white hover:opacity-90"
      >
        Go home
      </Link>
    </div>
  );
}
