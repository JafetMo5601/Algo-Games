const COMPLETED_KEY = "algo-games-completed";

export type LessonId = string;

export interface ProgressRepository {
  getCompleted(): Promise<LessonId[]>;
  setCompleted(ids: LessonId[]): Promise<void>;
  addCompleted(id: LessonId): Promise<LessonId[]>;
}

export function createProgressRepository(
  getCookie: (name: string) => string | undefined,
  setCookie: (name: string, value: string, options?: { maxAge: number }) => void
): ProgressRepository {
  return {
    async getCompleted(): Promise<LessonId[]> {
      const raw = getCookie(COMPLETED_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(decodeURIComponent(raw)) as string[];
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    },

    async setCompleted(ids: LessonId[]): Promise<void> {
      const value = encodeURIComponent(JSON.stringify(ids));
      setCookie(COMPLETED_KEY, value, { maxAge: 60 * 60 * 24 * 365 });
    },

    async addCompleted(id: LessonId): Promise<LessonId[]> {
      const current = await this.getCompleted();
      if (current.includes(id)) return current;
      const next = [...current, id];
      await this.setCompleted(next);
      return next;
    },
  };
}
