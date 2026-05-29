"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { courses } from "@/data/courses";
import { getCourseProgress, markCourseCompleted, isCourseComplete } from "@/lib/progress";
import { generateCertId, encodeCertificate, type CertificateData } from "@/lib/certificate";
import { QRCodeSVG } from "qrcode.react";

export default function AbschlussPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const router = useRouter();
  const course = courses.find((c) => c.id === courseId);

  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [certData, setCertData] = useState<CertificateData | null>(null);
  const [verifyUrl, setVerifyUrl] = useState("");
  const [totalScore, setTotalScore] = useState(0);
  const [totalQ, setTotalQ] = useState(0);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!course) return;
    const cp = getCourseProgress(course.id);
    const score = Object.values(cp.modules).reduce((a, m) => a + m.score, 0);
    const q = Object.values(cp.modules).reduce((a, m) => a + m.totalQuestions, 0);
    setTotalScore(score);
    setTotalQ(q);
    if (!isCourseComplete(course.id, course.modules.length)) {
      router.push(`/kurs/${course.id}`);
    }
  }, [course, router]);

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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const now = new Date().toISOString();
    const certId = generateCertId(name.trim(), now);
    const data: CertificateData = {
      name: name.trim(),
      completedAt: now,
      totalScore,
      totalQuestions: totalQ,
      certId,
    };
    markCourseCompleted(course!.id);
    setCertData(data);
    const base = typeof window !== "undefined" ? window.location.origin : "";
    setVerifyUrl(`${base}/verify?cert=${encodeCertificate(data)}`);
    setSubmitted(true);
  }

  const pct = totalQ ? Math.round((totalScore / totalQ) * 100) : 0;

  if (!submitted) {
    return (
      <main className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-zinc-900 rounded-2xl mx-auto flex items-center justify-center text-white text-2xl mb-6">
              🎓
            </div>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Abschluss</p>
            <h1 className="text-2xl font-bold tracking-tight mb-2">{course.title}</h1>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Du hast alle {course.modules.length} Module abgeschlossen.
              Gib deinen Namen ein, um dein Zertifikat zu erstellen.
            </p>
            {totalQ > 0 && (
              <div className="mt-4 inline-flex items-center gap-2 border border-zinc-200 bg-white rounded-full px-3.5 py-1.5 text-xs text-zinc-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {totalScore}/{totalQ} Fragen richtig · {pct}%
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                Vollständiger Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Max Mustermann"
                className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3.5 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
                required
                autoFocus
              />
              <p className="text-xs text-zinc-400 mt-2">Erscheint auf deinem Zertifikat</p>
            </div>
            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Zertifikat erstellen →
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href={`/kurs/${courseId}`} className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">
              ← Zurück zur Übersicht
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const dateStr = certData
    ? new Date(certData.completedAt).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" })
    : "";

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="max-w-sm mx-auto">

        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Fertig</p>
          <h1 className="text-2xl font-bold tracking-tight">Dein Zertifikat</h1>
          <p className="text-sm text-zinc-400 mt-1">Screenshot oder Browser-Druck zum Speichern</p>
        </div>

        <div
          id="certificate"
          ref={certRef}
          className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden mb-6"
        >
          <div className="bg-zinc-900 px-7 py-6 text-center">
            <p className="text-[0.6rem] font-semibold text-zinc-500 uppercase tracking-[0.2em] mb-1">AI Literacy Academy</p>
            <h2 className="text-xl font-bold text-white tracking-tight">Zertifikat</h2>
            <p className="text-xs text-zinc-400 mt-1">{course.title}</p>
          </div>

          <div className="px-7 py-7">
            <p className="text-xs text-zinc-400 text-center mb-1">Hiermit wird bestätigt, dass</p>
            <p className="text-xl font-bold text-zinc-900 text-center tracking-tight mb-1">{certData?.name}</p>
            <p className="text-xs text-zinc-400 text-center mb-6">den Kurs erfolgreich abgeschlossen hat.</p>

            <div className="grid grid-cols-3 gap-0 bg-zinc-50 rounded-xl overflow-hidden mb-6">
              {[
                { v: String(course.modules.length), l: "Module" },
                { v: `${certData?.totalScore}/${certData?.totalQuestions}`, l: "Punkte" },
                { v: `${certData?.totalQuestions ? Math.round((certData.totalScore / certData.totalQuestions) * 100) : 0}%`, l: "Quote" },
              ].map((s, i) => (
                <div key={i} className={`py-3 text-center ${i > 0 ? "border-l border-zinc-200" : ""}`}>
                  <p className="text-base font-bold text-zinc-900">{s.v}</p>
                  <p className="text-[0.65rem] text-zinc-400">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="text-center text-[0.7rem] text-zinc-400 mb-5">
              <p>{dateStr}</p>
              <p className="font-mono mt-0.5 text-zinc-300">{certData?.certId}</p>
            </div>

            {verifyUrl && (
              <div className="flex flex-col items-center gap-2">
                <div className="bg-white p-2.5 rounded-xl border border-zinc-200">
                  <QRCodeSVG value={verifyUrl} size={88} level="M" />
                </div>
                <p className="text-[0.65rem] text-zinc-400">Scannen zur Verifikation</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => window.print()}
            className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-800 transition-colors"
          >
            Als PDF speichern / Drucken
          </button>
          <Link
            href="/"
            className="block w-full text-center text-xs text-zinc-400 hover:text-zinc-600 transition-colors py-2"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </main>
  );
}
