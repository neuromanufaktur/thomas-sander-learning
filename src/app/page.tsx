import Link from "next/link";
import { courses } from "@/data/courses";

export default function HomePage() {
  const totalModules = courses.reduce((sum, c) => sum + c.modules.length, 0);

  return (
    <main className="min-h-screen flex flex-col">

      {/* ── Hero ── */}
      <section className="bg-zinc-950 text-white px-6 pt-16 pb-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 border border-zinc-700 rounded-full px-3.5 py-1 text-xs text-zinc-400 tracking-wide mb-10 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
          Kostenlos · Kein Login · Zertifikat
        </div>

        <h1 className="text-[2.625rem] leading-[1.1] font-bold tracking-tight mb-5 max-w-xs">
          AI Literacy<br />
          <span className="text-zinc-400">Academy</span>
        </h1>

        <p className="text-zinc-400 text-base leading-relaxed mb-10 max-w-xs">
          Drei Kurse. Alles was du über KI wissen musst.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-0 w-full max-w-xs border border-zinc-800 rounded-2xl overflow-hidden">
          {[
            { value: String(courses.length), label: "Kurse" },
            { value: String(totalModules), label: "Module" },
            { value: "0€", label: "Kostenlos" },
          ].map((s, i) => (
            <div key={i} className={`py-4 text-center ${i > 0 ? "border-l border-zinc-800" : ""}`}>
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Course Cards ── */}
      <section className="flex-1 px-6 py-12 bg-white">
        <div className="max-w-lg mx-auto">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-6">
            Kurse
          </p>

          <div className="space-y-4">
            {courses.map((course) => {
              const totalDuration = course.modules.reduce((sum, m) => {
                const mins = parseInt(m.duration, 10) || 0;
                return sum + mins;
              }, 0);

              return (
                <div
                  key={course.id}
                  className="bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:border-zinc-300 hover:shadow-sm transition-all duration-150"
                >
                  {/* Card top bar */}
                  <div className="bg-zinc-950 px-6 py-5 flex items-center gap-4">
                    <span className="text-3xl">{course.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-bold text-white leading-snug">{course.title}</h2>
                      <p className="text-sm text-zinc-400 mt-0.5">{course.tagline}</p>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="px-6 py-5">
                    <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                      {course.description}
                    </p>

                    {/* Meta row */}
                    <div className="flex items-center gap-4 mb-5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 inline-block" />
                        {course.modules.length} Module
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 inline-block" />
                        ~{totalDuration} Min.
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 inline-block" />
                        Zertifikat
                      </span>
                    </div>

                    <Link
                      href={`/kurs/${course.id}`}
                      className="block w-full bg-zinc-900 text-white text-sm font-semibold py-3.5 rounded-xl text-center hover:bg-zinc-800 transition-colors"
                    >
                      Kurs starten →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom note */}
          <div className="mt-10 text-center">
            <p className="text-xs text-zinc-400">
              Alle Kurse kostenlos · Mit Quiz und digitalem Zertifikat · Kein Login erforderlich
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-100 py-5 px-6">
        <p className="text-xs text-zinc-400 text-center">
          AI Literacy Academy · Grundlagenschulungen für das KI-Zeitalter
        </p>
      </footer>
    </main>
  );
}
