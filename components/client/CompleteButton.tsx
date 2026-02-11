"use client";

import { useTransition } from "react";
import { completeLesson } from "@/app/actions/progress";

export function CompleteButton({
  lessonId,
  completed,
}: {
  lessonId: string;
  completed: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() => {
        startTransition(() => void completeLesson(lessonId));
      }}
      disabled={completed || isPending}
      className="rounded bg-green-600 px-3 py-1.5 text-sm text-white hover:bg-green-700 disabled:opacity-50"
    >
      {completed ? "Completed" : isPending ? "Saving…" : "Mark complete"}
    </button>
  );
}
