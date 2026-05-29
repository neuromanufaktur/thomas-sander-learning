"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { decodeCertificate } from "@/lib/certificate";

export default function VerifyContent() {
  const params = useSearchParams();
  const encoded = params.get("cert");
  const cert = encoded ? decodeCertificate(encoded) : null;

  if (!cert) {
    return (
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center px-6">
        <div className="max-w-xs text-center">
          <div className="w-16 h-16 bg-zinc-100 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-6">?</div>
          <h1 className="text-lg font-bold mb-2">Zertifikat nicht gefunden</h1>
          <p className="text-sm text-zinc-400 mb-6">Dieser Link ist ungültig oder das Zertifikat wurde beschädigt.</p>
          <Link href="/" className="text-sm font-medium text-zinc-900 underline underline-offset-4">
            Zur Startseite
          </Link>
        </div>
      </main>
    );
  }

  const dateStr = new Date(cert.completedAt).toLocaleDateString("de-DE", {
    day: "2-digit", month: "long", year: "numeric",
  });
  const pct = cert.totalQuestions ? Math.round((cert.totalScore / cert.totalQuestions) * 100) : 0;

  return (
    <main className="min-h-screen bg-zinc-50 flex items-center justify-center px-6 py-10">
      <div className="max-w-sm w-full">

        {/* Valid badge */}
        <div className="flex items-center gap-3 mb-6 bg-white border border-zinc-200 rounded-2xl px-4 py-3">
          <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">✓</div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">Zertifikat verifiziert</p>
            <p className="text-xs text-zinc-400">Ausgestellt von Thomas Sander Learning</p>
          </div>
        </div>

        {/* Certificate */}
        <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="bg-zinc-900 px-7 py-6 text-center">
            <p className="text-[0.6rem] font-semibold text-zinc-500 uppercase tracking-[0.2em] mb-1">Thomas Sander Learning</p>
            <h1 className="text-xl font-bold text-white tracking-tight">Zertifikat</h1>
            <p className="text-xs text-zinc-400 mt-1">EU AI Act — Grundlagenschulung</p>
          </div>

          <div className="px-7 py-7">
            <p className="text-xs text-zinc-400 text-center mb-1">Hiermit wird bestätigt, dass</p>
            <p className="text-xl font-bold text-zinc-900 text-center tracking-tight mb-1">{cert.name}</p>
            <p className="text-xs text-zinc-400 text-center mb-6">den Kurs erfolgreich abgeschlossen hat.</p>

            <div className="grid grid-cols-3 gap-0 bg-zinc-50 rounded-xl overflow-hidden mb-6">
              {[
                { v: String(cert.totalScore), l: "Richtig" },
                { v: String(cert.totalQuestions), l: "Fragen" },
                { v: `${pct}%`, l: "Quote" },
              ].map((s, i) => (
                <div key={i} className={`py-3 text-center ${i > 0 ? "border-l border-zinc-200" : ""}`}>
                  <p className="text-base font-bold text-zinc-900">{s.v}</p>
                  <p className="text-[0.65rem] text-zinc-400">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="text-center text-[0.7rem] text-zinc-400">
              <p>Ausgestellt am {dateStr}</p>
              <p className="font-mono mt-0.5 text-zinc-300">{cert.certId}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">
            Thomas Sander Learning →
          </Link>
        </div>
      </div>
    </main>
  );
}
