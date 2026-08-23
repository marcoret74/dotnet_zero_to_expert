import { useState } from "react";
import { SAMPLES } from "../data/course";
import { CodeBlock } from "../lib/highlight";
import { Reveal } from "../lib/ui";

export default function Showcase() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const sample = SAMPLES[active];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* portapapeles no disponible */
    }
  };

  return (
    <section id="codigo" className="relative border-y border-line-soft bg-ink-900/40 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-violet-soft">
                02 · Código que verás en el curso
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-paper lg:text-[44px]">
                Nada de pseudocódigo.
                <br />
                <span className="text-stroke">Esto compila.</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted">
              Fragmentos reales del proyecto final: del arranque de la API al consumer de RabbitMQ,
              pasando por el agregado DDD y el pipeline de MediatR.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {/* editor */}
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-xl border border-line bg-ink-900 shadow-[0_24px_70px_rgba(3,6,16,0.65)]">
              <div className="flex flex-wrap items-center gap-1 border-b border-line-soft bg-ink-850 px-3 pt-2">
                {SAMPLES.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setActive(i)}
                    className={
                      "relative rounded-t-md px-3 py-2 font-mono text-[11px] transition-colors sm:text-[11.5px] " +
                      (active === i
                        ? "bg-ink-800 text-paper"
                        : "text-faint hover:bg-ink-800/60 hover:text-muted")
                    }
                  >
                    <span className={active === i ? "mr-1.5 text-amber" : "mr-1.5 text-faint"}>
                      ●
                    </span>
                    {s.file}
                    {active === i && (
                      <span className="absolute inset-x-2 top-0 h-[2px] rounded-full bg-amber" />
                    )}
                  </button>
                ))}
                <button
                  onClick={copy}
                  className={
                    "ml-auto mb-1.5 flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] transition-all duration-200 " +
                    (copied
                      ? "border-teal/60 bg-teal/10 text-teal"
                      : "border-line bg-ink-900 text-faint hover:border-violet/50 hover:text-paper")
                  }
                >
                  {copied ? (
                    <>
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path
                          d="M2.5 6.5 5 9l4.5-6"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      copiado
                    </>
                  ) : (
                    <>
                      <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                        <path d="M9.5 4.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                      copiar
                    </>
                  )}
                </button>
              </div>

              <div key={sample.id} className="max-h-[520px] overflow-y-auto bg-ink-800/50 px-2 py-4">
                <CodeBlock code={sample.code} />
              </div>

              <div className="flex items-center justify-between border-t border-line-soft bg-ink-850 px-4 py-2 font-mono text-[10.5px] text-faint">
                <span>
                  Store.Api / <span className="text-violet-soft">{sample.label}</span>
                </span>
                <span>{sample.code.split("\n").length} líneas</span>
              </div>
            </div>
          </Reveal>

          {/* notas */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={200}>
              <div key={sample.id + "-note"} className="reveal is-in">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-amber">
                  {sample.label}
                </p>
                <h3 className="mt-3 font-display text-[26px] font-bold leading-tight text-paper">
                  {sample.file}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{sample.note}</p>

                <ul className="mt-6 space-y-3">
                  {sample.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-violet/15 font-mono text-[10.5px] font-bold text-violet-soft">
                        {i + 1}
                      </span>
                      <span className="text-[14px] leading-relaxed text-paper/85">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
