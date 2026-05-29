export interface ModuleProgress {
  completed: boolean;
  score: number;
  totalQuestions: number;
  completedAt?: string;
}

export interface CourseProgress {
  modules: Record<string, ModuleProgress>;
  startedAt?: string;
  completedAt?: string;
  userName?: string;
}

const STORAGE_KEY = "aaa_progress";

export function getProgress(): CourseProgress {
  if (typeof window === "undefined") return { modules: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { modules: {} };
  } catch {
    return { modules: {} };
  }
}

export function saveModuleProgress(moduleId: string, score: number, total: number) {
  const progress = getProgress();
  if (!progress.startedAt) progress.startedAt = new Date().toISOString();
  progress.modules[moduleId] = {
    completed: true,
    score,
    totalQuestions: total,
    completedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function saveUserName(name: string) {
  const progress = getProgress();
  progress.userName = name;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markCourseCompleted() {
  const progress = getProgress();
  progress.completedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}
