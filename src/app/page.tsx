import Link from "next/link";
import { modules } from "@/data/modules";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* ── Hero ── */}
      <section className="bg-zinc-950 text-white px-6 pt-16 pb-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 border border-zinc-700 rounded-full px-3.5 py-1 text-xs text-zinc-400 tracking-wide mb-10 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
          EU AI Act · Kostenlos · Kein Login
        </div>

        <h1 className="text-[2.625rem] leading-[1.1] font-bold tracking-tight mb-5 max-w-xs">
          Thomas Sander<br />
          <span className="text-zinc-400">Learning</span>
        </h1>

        <p className="text-zinc-400 text-base leading-relaxed mb-10 max-w-xs">
          Den EU AI Act verstehen — für alle Mitarbeiter im Unternehmen.
          Mit Quiz und digitalem Zertifikat.
        </p>

        <Link
          href="/kurs"
          className="w-full max-w-xs bg-white text-zinc-900 font-semibold text-sm py-3.5 rounded-xl hover:bg-zinc-100 transition-colors"
        >
          Kurs starten →
        </Link>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-0 mt-14 w-full max-w-xs border border-zinc-800 rounded-2xl overflow-hidden">
          {[
            { value: modules.length.toString(), label: "Module" },
            { value: "~45", label: "Minuten" },
            { value: "0€", label: "Kostenlos" },
          ].map((s, i) => (
            <div key={i} className={`py-4 text-center ${i > 0 ? "border-l border-zinc-800" : ""}`}>
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Module list ── */}
      <section className="flex-1 px-6 py-12 bg-white">
        <div className="max-w-lg mx-auto">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-6">
            Kursinhalt
          </p>

          <div className="divide-y divide-zinc-100">
            {modules.map((mod, i) => (
              <div key={mod.id} className="flex items-start gap-4 py-4">
                <span className="text-xs font-mono text-zinc-400 pt-0.5 w-6 flex-shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-zinc-900 text-sm leading-snug">{mod.title}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{mod.description}</p>
                </div>
                <span className="text-xs text-zinc-400 flex-shrink-0 pt-0.5">{mod.duration}</span>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 border border-zinc-200 rounded-2xl p-6">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">Zertifikat</p>
            <p className="text-zinc-700 text-sm leading-relaxed mb-5">
              Nach dem letzten Modul erhältst du ein digitales Zertifikat mit eindeutigem QR-Code —
              verifizierbar für deinen Arbeitgeber.
            </p>
            <Link
              href="/kurs"
              className="block w-full bg-zinc-900 text-white text-sm font-semibold py-3.5 rounded-xl text-center hover:bg-zinc-800 transition-colors"
            >
              Jetzt starten →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-100 py-5 px-6">
        <p className="text-xs text-zinc-400 text-center">
          Thomas Sander Learning · EU AI Act Grundlagenschulung
        </p>
      </footer>
    </main>
  );
}
