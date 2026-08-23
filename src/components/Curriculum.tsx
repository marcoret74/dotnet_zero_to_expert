import { useState } from "react";
import { MODULES, TOTAL_LESSONS, type Module } from "../data/course";
import { Reveal, useProgress } from "../lib/ui";

const LEVEL_STYLE: Record<Module["level"], string> = {
  Inicial: "border-teal/40 bg-teal/10 text-teal",
  Intermedio: "border-amber/40 bg-amber/10 text-amber",
  Avanzado: "border-violet/40 bg-violet/10 text-violet-soft",
  Experto: "border-rose/40 bg-rose/10 text-rose",
};

function ModuleCard({
  module,
  open,
  onToggle,
  doneCount,
  onLesson,
  isDone,
}: {
  module: Module;
  open: boolean;
  onToggle: () => void;
  doneCount: number;
  onLesson: (id: string) => void;
  isDone: (id: string) => boolean;
}) {
  const pct = Math.round((doneCount / module.lessons.length) * 100);
  const complete = doneCount === module.lessons.length;

  return (
    <article
      className={
        "group overflow-hidden rounded-xl border transition-all duration-300 " +
        (open
          ? "border-violet/40 bg-ink-900 shadow-[0_16px_50px_rgba(5,9,22,0.6)]"
          : "border-line bg-ink-900/60 hover:border-violet/30 hover:bg-ink-900")
      }
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
      >
        <span
          className={
            "font-mono text-[13px] font-bold transition-colors " +
            (complete ? "text-teal" : "text-faint group-hover:text-violet-soft")
          }
        >
          {module.code}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-[16.5px] font-bold tracking-tight text-paper sm:text-[18px]">
            {module.title}
          </span>
          <span className="mt-0.5 hidden text-[13px] text-muted sm:block">{module.tagline}</span>
        </span>

        <span
          className={
            "hidden shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wide md:inline-block " +
            LEVEL_STYLE[module.level]
          }
        >
          {module.level}
        </span>

        <span className="hidden shrink-0 font-mono text-[11.5px] text-faint sm:inline">
          {module.hours}h · {module.lessons.length} lec
        </span>

        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden
          className={
            "shrink-0 text-faint transition-transform duration-300 " + (open ? "rotate-180 text-violet" : "")
          }
        >
          <path d="M4 7l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* progreso del módulo */}
      <div className="mx-5 h-[3px] overflow-hidden rounded-full bg-ink-700 sm:mx-6">
        <div
          className={
            "h-full rounded-full transition-all duration-500 " +
            (complete ? "bg-teal" : "bg-violet")
          }
          style={{ width: pct + "%" }}
        />
      </div>

      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pt-3 text-[13px] text-muted sm:hidden sm:px-6">{module.tagline}</p>
          <ul className="mt-3 px-2 pb-4 sm:px-3">
            {module.lessons.map((l, i) => {
              const id = module.id + ":" + i;
              const checked = isDone(id);
              return (
                <li key={id}>
                  <button
                    onClick={() => onLesson(id)}
                    className={
                      "flex w-full items-center gap-3.5 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 " +
                      (checked ? "bg-teal/[0.06]" : "hover:bg-ink-800")
                    }
                  >
                    <span
                      className={
                        "flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-[5px] border transition-all duration-200 " +
                        (checked
                          ? "border-teal bg-teal text-ink"
                          : "border-line bg-ink-800 text-transparent hover:border-violet/70")
                      }
                    >
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path
                          d="M2.5 6.5 5 9l4.5-6"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span
                      className={
                        "flex-1 text-[14px] transition-all duration-200 " +
                        (checked ? "text-faint line-through decoration-teal/50" : "text-paper/90")
                      }
                    >
                      {l.t}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-faint">{l.m} min</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap items-center gap-2 border-t border-line-soft px-5 pb-5 pt-4 sm:px-6">
            <span className="mr-1 font-mono text-[10.5px] uppercase tracking-widest text-faint">
              Dominarás:
            </span>
            {module.skills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-ink-700/80 px-2.5 py-1 font-mono text-[10.5px] text-violet-soft transition-colors hover:bg-violet/20"
              >
                {s}
              </span>
            ))}
            <span className="ml-auto font-mono text-[11px] text-muted">
              {doneCount}/{module.lessons.length} completadas
              {complete && <span className="ml-2 text-teal">✓ módulo completo</span>}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Curriculum() {
  const [openId, setOpenId] = useState<string>(MODULES[0].id);
  const { done, toggle, reset, moduleCount, totalDone, percent } = useProgress();

  return (
    <section id="ruta" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14">
        {/* -------- columna sticky -------- */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-teal">
              01 · La ruta de aprendizaje
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-paper lg:text-[44px]">
              12 módulos.
              <br />
              Un solo destino:
              <br />
              <span className="text-stroke-amber">nivel experto.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Cada módulo construye sobre el anterior. Marca las lecciones que completes: tu
              progreso se guarda en este navegador y te acompaña de la primera variable al
              despliegue final.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-7 rounded-xl border border-line bg-ink-900 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[13px] font-bold uppercase tracking-widest text-muted">
                  Tu progreso
                </span>
                <span className="font-mono text-[13px] text-violet-soft">
                  {totalDone}/{TOTAL_LESSONS}
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet to-teal transition-all duration-700"
                  style={{ width: percent + "%" }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[12px] text-faint">{percent}% de la ruta</span>
                {totalDone > 0 && (
                  <button
                    onClick={reset}
                    className="font-mono text-[12px] text-faint underline decoration-line underline-offset-4 transition-colors hover:text-rose"
                  >
                    reiniciar
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-5 flex flex-wrap gap-2">
              {(Object.keys(LEVEL_STYLE) as Module["level"][]).map((l) => (
                <span
                  key={l}
                  className={
                    "rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold " +
                    LEVEL_STYLE[l]
                  }
                >
                  {l}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* -------- módulos -------- */}
        <div className="flex flex-col gap-4">
          {MODULES.map((m, idx) => (
            <Reveal key={m.id} delay={Math.min(idx * 60, 300)}>
              <ModuleCard
                module={m}
                open={openId === m.id}
                onToggle={() => setOpenId(openId === m.id ? "" : m.id)}
                doneCount={moduleCount(m.id, m.lessons.length)}
                onLesson={toggle}
                isDone={(id) => done.has(id)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
