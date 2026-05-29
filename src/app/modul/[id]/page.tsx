"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { courses, findModuleById } from "@/data/courses";
import { saveModuleProgress, getCourseProgress } from "@/lib/progress";
import MarkdownContent from "@/components/MarkdownContent";
import { getSelectedTool, AI_TOOLS } from "@/lib/tool";

type Phase = "learn" | "quiz" | "result";

export default function ModulPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const found = findModuleById(id);
  const mod = found?.module ?? null;
  const course = found?.course ?? null;

  // Index of this module within the course
  const modIndex = course ? course.modules.findIndex((m) => m.id === id) : -1;
  const courseModules = course?.modules ?? [];
  const nextModule = modIndex >= 0 ? courseModules[modIndex + 1] : undefined;

  const [phase, setPhase] = useState<Phase>("learn");
  const [currentQ, setCurrentQ] = useState(0);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  // single-choice: number | null; multi-choice: Set<number>
  const [selectedSingle, setSelectedSingle] = useState<number | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<Set<number>>(new Set());
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [alreadyDone, setAlreadyDone] = useState(false);

  useEffect(() => {
    if (!mod || !course) return;
    const cp = getCourseProgress(course.id);
    if (cp.modules[id]?.completed) setAlreadyDone(true);
    if (course.id === "prompt") {
      const t = getSelectedTool();
      if (t) setActiveTool(AI_TOOLS.find((x) => x.id === t)?.label ?? null);
    }
  }, [id, mod, course]);

  if (!mod || !course) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400 text-sm">Modul nicht gefunden.</p>
          <Link href="/" className="text-zinc-900 text-sm font-medium mt-3 inline-block underline underline-offset-4">
            Zur Startseite
          </Link>
        </div>
      </main>
    );
  }

  const total = mod.quiz.length;
  const score = answers.filter(Boolean).length;
  const courseId = course.id;
  const currentQuestion = mod.quiz[currentQ];
  const isMulti = currentQuestion?.multipleChoice ?? false;

  function isCurrentAnswered(): boolean {
    if (isMulti) return selectedMulti.size > 0;
    return selectedSingle !== null;
  }

  function isAnswerCorrect(): boolean {
    const q = currentQuestion;
    if (q.multipleChoice) {
      if (selectedMulti.size !== q.correctIndices.length) return false;
      return q.correctIndices.every((i) => selectedMulti.has(i));
    }
    return selectedSingle === q.correctIndices[0];
  }

  function handleConfirm() {
    if (!isCurrentAnswered()) return;
    setConfirmed(true);
    setAnswers((prev) => [...prev, isAnswerCorrect()]);
  }

  function handleNext() {
    if (currentQ < total - 1) {
      setCurrentQ((q) => q + 1);
      setSelectedSingle(null);
      setSelectedMulti(new Set());
      setConfirmed(false);
    } else {
      const finalAnswers = [...answers];
      // last question answer already pushed in handleConfirm
      const finalScore = finalAnswers.filter(Boolean).length;
      saveModuleProgress(courseId, id, finalScore, total);
      setPhase("result");
    }
  }

  function handleContinue() {
    if (nextModule) router.push(`/modul/${nextModule.id}`);
    else router.push(`/abschluss/${courseId}`);
  }

  function handleRepeat() {
    setPhase("learn");
    setCurrentQ(0);
    setSelectedSingle(null);
    setSelectedMulti(new Set());
    setConfirmed(false);
    setAnswers([]);
  }

  function toggleMulti(i: number) {
    setSelectedMulti((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function getOptionClass(i: number): string {
    const q = currentQuestion;
    const isCorrectOption = q.correctIndices.includes(i);

    if (!confirmed) {
      if (isMulti) {
        return selectedMulti.has(i)
          ? "border-zinc-900 bg-zinc-50 text-zinc-900 cursor-pointer"
          : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 cursor-pointer";
      }
      return i === selectedSingle
        ? "border-zinc-900 bg-zinc-900 text-white cursor-pointer"
        : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 cursor-pointer";
    }

    // confirmed state
    if (isCorrectOption) return "border-emerald-400 bg-emerald-50 text-emerald-900";
    if (isMulti && selectedMulti.has(i)) return "border-red-300 bg-red-50 text-red-800";
    if (!isMulti && i === selectedSingle) return "border-red-300 bg-red-50 text-red-800";
    return "border-zinc-100 bg-zinc-50 text-zinc-400 opacity-60";
  }

  function getBadgeClass(i: number): string {
    const q = currentQuestion;
    const isCorrectOption = q.correctIndices.includes(i);

    if (!confirmed) {
      if (isMulti) {
        return selectedMulti.has(i)
          ? "bg-zinc-800 text-white"
          : "bg-zinc-100 text-zinc-500";
      }
      return i === selectedSingle
        ? "bg-white/20 text-white"
        : "bg-zinc-100 text-zinc-500";
    }

    if (isCorrectOption) return "bg-emerald-500 text-white";
    if (isMulti && selectedMulti.has(i)) return "bg-red-400 text-white";
    if (!isMulti && i === selectedSingle) return "bg-red-400 text-white";
    return "bg-zinc-200 text-zinc-400";
  }

  const lastAnswerCorrect = answers[answers.length - 1] ?? false;

  return (
    <main className="min-h-screen bg-zinc-50 pb-20">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-zinc-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <Link href={`/kurs/${course.id}`} className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors">
            ← Übersicht
          </Link>

          {/* Module dots */}
          <div className="flex items-center gap-1.5">
            {courseModules.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all ${
                  i < modIndex
                    ? "w-1.5 h-1.5 bg-zinc-900"
                    : i === modIndex
                    ? "w-4 h-1.5 bg-zinc-900"
                    : "w-1.5 h-1.5 bg-zinc-300"
                }`}
              />
            ))}
          </div>

          <span className="text-xs font-mono text-zinc-400">{modIndex + 1}/{courseModules.length}</span>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-6">

        {/* Module label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0">
            {String(modIndex + 1).padStart(2, "0")}
          </div>
          <div>
            <p className="text-[0.65rem] font-semibold text-zinc-400 uppercase tracking-widest">Modul {modIndex + 1}</p>
            <h1 className="text-lg font-bold text-zinc-900 leading-snug">{mod.title}</h1>
          </div>
        </div>

        {alreadyDone && phase === "learn" && (
          <div className="mb-5 flex items-center gap-2.5 bg-zinc-100 rounded-xl px-4 py-3 text-xs text-zinc-500">
            <span className="w-4 h-4 rounded-full bg-zinc-900 text-white flex items-center justify-center text-[9px] font-bold flex-shrink-0">✓</span>
            Bereits abgeschlossen — du kannst es nochmals durchgehen.
          </div>
        )}

        {/* ── LEARN PHASE ── */}
        {phase === "learn" && (
          <>
            {activeTool && (
              <div className="mb-4 flex items-center gap-2.5 bg-zinc-900 text-white rounded-xl px-4 py-3 text-xs">
                <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-bold flex-shrink-0">→</span>
                <span>Inhalte für <span className="font-semibold">{activeTool}</span> — Beispiele beziehen sich auf dieses Tool.</span>
              </div>
            )}
            <div className="bg-white rounded-2xl border border-zinc-200 px-6 py-7 mb-5">
              <MarkdownContent content={mod.content} />
            </div>
            <button
              onClick={() => setPhase("quiz")}
              className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors"
            >
              Zum Quiz → {total} Fragen
            </button>
          </>
        )}

        {/* ── QUIZ PHASE ── */}
        {phase === "quiz" && (
          <>
            {/* Quiz progress bar */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-0.5 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-zinc-900 rounded-full transition-all duration-500"
                  style={{ width: `${(currentQ / total) * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono text-zinc-400 flex-shrink-0">{currentQ + 1}/{total}</span>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 px-6 py-6 mb-4">

              {/* Multiple choice badge */}
              {isMulti && (
                <div className="inline-flex items-center gap-1.5 bg-zinc-100 text-zinc-600 text-[0.65rem] font-semibold uppercase tracking-wider rounded-full px-3 py-1 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 inline-block" />
                  Mehrere Antworten möglich
                </div>
              )}

              <p className="text-base font-semibold text-zinc-900 leading-snug mb-6">
                {currentQuestion.question}
              </p>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, i) => (
                  <button
                    key={i}
                    disabled={confirmed}
                    onClick={() => {
                      if (confirmed) return;
                      if (isMulti) toggleMulti(i);
                      else setSelectedSingle(i);
                    }}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl border-2 text-left transition-all duration-150 ${getOptionClass(i)}`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 transition-colors ${getBadgeClass(i)}`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm font-medium leading-snug">{opt}</span>
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {confirmed && (
                <div className={`mt-5 px-4 py-3.5 rounded-xl text-sm leading-relaxed ${
                  lastAnswerCorrect
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                }`}>
                  <span className="font-semibold block mb-1">
                    {lastAnswerCorrect
                      ? "Richtig ✓"
                      : isMulti
                      ? "Nicht ganz — die richtigen Antworten sind markiert."
                      : "Fast — die richtige Antwort ist " + String.fromCharCode(65 + currentQuestion.correctIndices[0]) + "."}
                  </span>
                  {currentQuestion.explanation}
                </div>
              )}
            </div>

            {!confirmed ? (
              <button
                disabled={!isCurrentAnswered()}
                onClick={handleConfirm}
                className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Antwort bestätigen
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                {currentQ < total - 1 ? "Nächste Frage →" : "Ergebnis →"}
              </button>
            )}
          </>
        )}

        {/* ── RESULT PHASE ── */}
        {phase === "result" && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-zinc-900 text-white mx-auto flex items-center justify-center text-3xl mb-6">
              {score === total ? "🏆" : score >= total / 2 ? "✓" : "📖"}
            </div>

            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Ergebnis</p>
            <h2 className="text-3xl font-bold tracking-tight mb-1">
              {score}/{total}
            </h2>
            <p className="text-sm text-zinc-500 mb-8">
              {score === total
                ? "Perfekt. Alle Fragen richtig."
                : score >= total / 2
                ? "Gut gemacht. Weiter so."
                : "Lies den Lernabschnitt nochmals durch."}
            </p>

            {/* Answer breakdown */}
            <div className="flex gap-2 justify-center mb-8">
              {answers.map((correct, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                    correct ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-400"
                  }`}
                >
                  {correct ? "✓" : "✗"}
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <button
                onClick={handleContinue}
                className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                {nextModule ? `Weiter: ${nextModule.title} →` : "Zertifikat erstellen 🎓"}
              </button>
              <button
                onClick={handleRepeat}
                className="w-full bg-zinc-100 text-zinc-700 text-sm font-medium py-3.5 rounded-xl hover:bg-zinc-200 transition-colors"
              >
                Modul wiederholen
              </button>
              <Link
                href={`/kurs/${course.id}`}
                className="block w-full text-xs text-zinc-400 hover:text-zinc-600 transition-colors py-2 text-center"
              >
                Zur Kursübersicht
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
