"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  createProgressRepository,
  type LessonId,
} from "@/lib/progress/repository";

async function getProgressRepo() {
  const cookieStore = await cookies();
  return createProgressRepository(
    (name) => cookieStore.get(name)?.value,
    (name, value, options) => {
      cookieStore.set(name, value, {
        path: "/",
        maxAge: options?.maxAge ?? 60 * 60 * 24 * 365,
        sameSite: "lax",
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
      });
    }
  );
}

export async function getCompletedLessons(): Promise<LessonId[]> {
  const repo = await getProgressRepo();
  return repo.getCompleted();
}

export async function completeLesson(lessonId: LessonId): Promise<LessonId[]> {
  const repo = await getProgressRepo();
  const next = await repo.addCompleted(lessonId);
  revalidatePath("/learn");
  revalidatePath("/learn/algorithms");
  revalidatePath("/learn/patterns");
  revalidatePath("/learn/architecture");
  return next;
}
