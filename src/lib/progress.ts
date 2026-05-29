const STORAGE_KEY = "aaa_progress";

export interface ModuleProgress {
  completed: boolean;
  score: number;
  totalQuestions: number;
  completedAt?: string;
}

export interface CourseProgress {
  modules: Record<string, ModuleProgress>;
  completedAt?: string;
}

export interface AllProgress {
  courses: Record<string, CourseProgress>;
  startedAt?: string;
}

function getAllProgress(): AllProgress {
  if (typeof window === "undefined") return { courses: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { courses: {} };
  } catch {
    return { courses: {} };
  }
}

function saveAllProgress(progress: AllProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getCourseProgress(courseId: string): CourseProgress {
  const all = getAllProgress();
  return all.courses[courseId] ?? { modules: {} };
}

export function saveModuleProgress(
  courseId: string,
  moduleId: string,
  score: number,
  total: number
): void {
  const all = getAllProgress();
  if (!all.startedAt) all.startedAt = new Date().toISOString();
  if (!all.courses[courseId]) all.courses[courseId] = { modules: {} };
  all.courses[courseId].modules[moduleId] = {
    completed: true,
    score,
    totalQuestions: total,
    completedAt: new Date().toISOString(),
  };
  saveAllProgress(all);
}

export function markCourseCompleted(courseId: string): void {
  const all = getAllProgress();
  if (!all.courses[courseId]) all.courses[courseId] = { modules: {} };
  all.courses[courseId].completedAt = new Date().toISOString();
  saveAllProgress(all);
}

export function isCourseComplete(courseId: string, totalModules: number): boolean {
  const cp = getCourseProgress(courseId);
  const completedCount = Object.values(cp.modules).filter((m) => m.completed).length;
  return completedCount >= totalModules;
}

export function resetAllProgress(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}
