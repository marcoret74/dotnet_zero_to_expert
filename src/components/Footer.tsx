import { Reveal, scrollToId } from "../lib/ui";
import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line-soft">
      <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-teal">
                git init tu-carrera
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,5.5vw,4.2rem)] font-extrabold leading-[1.02] tracking-tight text-paper">
                Tu primer commit
                <br />
                empieza <span className="text-amber">hoy.</span>
              </h2>
            </div>
            <button
              onClick={() => scrollToId("ruta")}
              className="group flex items-center gap-3 rounded-lg bg-violet px-7 py-4 font-display text-[16px] font-bold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-soft active:translate-y-0"
            >
              Empezar por el Módulo 01
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </svg>
            </button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line-soft pt-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-display text-[14px] font-bold text-paper">
                ruta<span className="text-violet">.net</span>10
              </span>
            </div>
            <p className="font-mono text-[12px] text-faint">
              // construido como se enseña: con C#, café y tests en verde
            </p>
            <div className="flex items-center gap-5">
              {[
                { id: "ruta", label: "Ruta" },
                { id: "codigo", label: "Código" },
                { id: "arquitectura", label: "Arquitectura" },
                { id: "faq", label: "FAQ" },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollToId(l.id)}
                  className="text-[13px] font-medium text-muted transition-colors hover:text-paper"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 sm:flex-row">
          <p className="font-mono text-[11px] text-faint">
            © 2026 ruta.net10 — .NET 10 · C# 14 · ASP.NET Core · LTS hasta 2028
          </p>
          <p className="font-mono text-[11px] text-faint">
            <span className="text-teal">96</span> lecciones · <span className="text-violet-soft">12</span> módulos ·{" "}
            <span className="text-amber">1</span> proyecto final
          </p>
        </div>
      </div>
    </footer>
  );
}
