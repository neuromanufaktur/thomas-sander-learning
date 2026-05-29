"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { courses } from "@/data/courses";
import { getCourseProgress } from "@/lib/progress";
import { getSelectedTool, setSelectedTool, AI_TOOLS, type AITool } from "@/lib/tool";

export default function KursPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find((c) => c.id === courseId);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [selectedTool, setSelectedToolState] = useState<AITool | null>(null);

  useEffect(() => {
    if (!courseId) return;
    const cp = getCourseProgress(courseId);
    setDone(new Set(Object.keys(cp.modules).filter((k) => cp.modules[k].completed)));
    setSelectedToolState(getSelectedTool());
  }, [courseId]);

  if (!course) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400 text-sm">Kurs nicht gefunden.</p>
          <Link href="/" className="text-zinc-900 text-sm font-medium mt-3 inline-block underline underline-offset-4">
            Zur Startseite
          </Link>
        </div>
      </main>
    );
  }

  const allDone = done.size === course.modules.length;
  const pct = course.modules.length > 0
    ? Math.round((done.size / course.modules.length) * 100)
    : 0;

  return (
    <main className="min-h-screen bg-zinc-50">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-zinc-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors">
            ← Zurück
          </Link>
          <span className="text-sm font-semibold text-zinc-900">{course.title}</span>
          <span className="text-xs font-mono text-zinc-400">{done.size}/{course.modules.length}</span>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-8">

        {/* Course intro */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{course.icon}</span>
            <div>
              <h1 className="text-xl font-bold text-zinc-900">{course.title}</h1>
              <p className="text-sm text-zinc-500">{course.tagline}</p>
            </div>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Fortschritt</span>
            <span className="text-xs font-mono text-zinc-400">{pct}%</span>
          </div>
          <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-900 rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Tool picker for Prompt Engineering course */}
        {courseId === "prompt" && (
          <div className="mb-6 bg-white rounded-2xl border border-zinc-200 px-5 py-4">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">
              Mit welchem Tool arbeitest du?
            </p>
            <div className="flex flex-wrap gap-2">
              {AI_TOOLS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedTool(t.id);
                    setSelectedToolState(t.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedTool === t.id
                      ? "bg-zinc-900 text-white border-zinc-900"
                      : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {selectedTool && (
              <p className="text-xs text-zinc-400 mt-2.5">
                Inhalte sind auf <span className="font-semibold text-zinc-600">{AI_TOOLS.find(t => t.id === selectedTool)?.label}</span> abgestimmt.
              </p>
            )}
          </div>
        )}

        {/* Modules */}
        <div className="space-y-2">
          {course.modules.map((mod, i) => {
            const isDone = done.has(mod.id);
            const isNext = !isDone && (i === 0 || done.has(course.modules[i - 1].id));

            return (
              <Link
                key={mod.id}
                href={`/modul/${mod.id}`}
                className={`group flex items-center gap-4 bg-white rounded-2xl px-5 py-4 border transition-all duration-150 active:scale-[0.99] ${
                  isNext
                    ? "border-zinc-300 shadow-sm shadow-zinc-100"
                    : isDone
                    ? "border-zinc-100"
                    : "border-zinc-100 opacity-70"
                }`}
              >
                {/* Status dot / number */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-colors ${
                  isDone
                    ? "bg-zinc-900 text-white"
                    : isNext
                    ? "bg-zinc-100 text-zinc-900 group-hover:bg-zinc-900 group-hover:text-white"
                    : "bg-zinc-100 text-zinc-400"
                }`}>
                  {isDone ? "✓" : String(i + 1).padStart(2, "0")}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold leading-snug ${isDone ? "text-zinc-500" : "text-zinc-900"}`}>
                    {mod.title}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">{mod.duration} · {mod.quiz.length} Fragen</p>
                </div>

                <span className="text-zinc-300 group-hover:text-zinc-500 transition-colors text-sm">→</span>
              </Link>
            );
          })}
        </div>

        {/* Certificate CTA */}
        {allDone && (
          <div className="mt-8 bg-zinc-900 text-white rounded-2xl p-6 text-center">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">Abschluss</p>
            <p className="font-semibold mb-1">Kurs abgeschlossen 🎓</p>
            <p className="text-sm text-zinc-400 mb-5">
              Erstelle jetzt dein digitales Zertifikat.
            </p>
            <Link
              href={`/abschluss/${courseId}`}
              className="inline-block bg-white text-zinc-900 text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-zinc-100 transition-colors"
            >
              Zertifikat erstellen →
            </Link>
          </div>
        )}

        {!allDone && done.size === 0 && (
          <p className="mt-6 text-center text-xs text-zinc-400">
            Beginne mit Modul 01 — jedes Modul hat Lerninhalt und ein kurzes Quiz.
          </p>
        )}
      </div>
    </main>
  );
}
