"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { modules } from "@/data/modules";
import { getProgress } from "@/lib/progress";

export default function KursPage() {
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    const p = getProgress();
    setDone(new Set(Object.keys(p.modules).filter((k) => p.modules[k].completed)));
  }, []);

  const allDone = done.size === modules.length;
  const pct = Math.round((done.size / modules.length) * 100);

  return (
    <main className="min-h-screen bg-zinc-50">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-zinc-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors">
            ← Zurück
          </Link>
          <span className="text-sm font-semibold text-zinc-900">Thomas Sander Learning</span>
          <span className="text-xs font-mono text-zinc-400">{done.size}/{modules.length}</span>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-8">

        {/* Progress */}
        <div className="mb-8">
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

        {/* Modules */}
        <div className="space-y-2">
          {modules.map((mod, i) => {
            const isDone = done.has(mod.id);
            const isNext = !isDone && (i === 0 || done.has(modules[i - 1].id));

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
              href="/abschluss"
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
