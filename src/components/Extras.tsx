import { useState } from "react";
import { FAQS } from "../data/course";
import { Reveal } from "../lib/ui";

const icon = "h-[22px] w-[22px]";

const IconRepo = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="6" cy="5" r="2.4" />
    <circle cx="6" cy="19" r="2.4" />
    <circle cx="18" cy="9" r="2.4" />
    <path d="M6 7.4v9.2M6 12c6 0 9-1 12-3" />
  </svg>
);
const IconTarget = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="0.8" fill="currentColor" />
  </svg>
);
const IconChat = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z" />
    <path d="M8.5 10.5h7M8.5 13.5h4.5" />
  </svg>
);
const IconShield = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 3 5 6v5c0 5 3 8.4 7 10 4-1.6 7-5 7-10V6z" />
    <path d="m9 11.5 2.2 2.2L15.5 9" />
  </svg>
);
const IconCheck = () => (
  <svg className="h-4 w-4 shrink-0 text-teal" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Includes() {
  return (
    <section id="extras" className="relative border-t border-line-soft bg-ink-900/40 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-teal">
                04 · Qué lleva dentro
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-paper lg:text-[44px]">
                Todo lo que necesitas,
                <br />
                <span className="text-stroke">nada que sobre.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          {/* proyecto final */}
          <Reveal className="lg:col-span-4 lg:row-span-2" delay={0}>
            <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-gradient-to-br from-ink-800 to-ink-900 p-7 transition-colors duration-300 hover:border-violet/50">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-violet-soft">
                El plato fuerte
              </p>
              <h3 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-paper">
                E-commerce completo, de la BD al navegador
              </h3>
              <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-muted">
                Lo construyes módulo a módulo y termina siendo un sistema real: API con CQRS,
                dominio DDD, eventos por RabbitMQ, tests con contenedores y UI en Blazor con SSR.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  "API ASP.NET Core 10 + JWT",
                  "CQRS con MediatR y behaviors",
                  "Agregados, value objects y eventos",
                  "RabbitMQ con outbox y sagas",
                  "Tests con Testcontainers",
                  "Frontend Blazor Web App",
                  "Docker Compose con todo el stack",
                  "Observabilidad con OpenTelemetry",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2.5 text-[13.5px] text-paper/85">
                    <IconCheck />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-7 inline-flex items-center gap-2 rounded-lg border border-line bg-ink-900/80 px-4 py-2.5 font-mono text-[12px] text-teal">
                <span className="text-faint">$</span> docker compose up — 9 servicios, cero magia
              </div>
            </div>
          </Reveal>

          {/* ejercicios */}
          <Reveal className="lg:col-span-2" delay={100}>
            <div className="group h-full rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber/50">
              <span className="text-amber transition-transform duration-300 group-hover:rotate-12">
                <IconTarget />
              </span>
              <div className="mt-4 font-display text-5xl font-extrabold text-paper">
                90<span className="text-amber">+</span>
              </div>
              <p className="mt-1 font-display text-[15px] font-bold text-paper">
                ejercicios y katas
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Con tests que pasan en verde cuando el diseño es el correcto. Incluida la kata SOLID
                y el TDD de cupones.
              </p>
            </div>
          </Reveal>

          {/* repos */}
          <Reveal className="lg:col-span-2" delay={160}>
            <div className="group h-full rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50">
              <span className="text-teal transition-transform duration-300 group-hover:-rotate-6">
                <IconRepo />
              </span>
              <p className="mt-4 font-display text-[17px] font-bold text-paper">
                Código fuente por módulo
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                12 ramas, una por módulo: cada checkpoint del proyecto está versionado para que
                puedas comparar tu solución con la del curso.
              </p>
            </div>
          </Reveal>

          {/* comunidad */}
          <Reveal className="lg:col-span-2" delay={0}>
            <div className="group h-full rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/50">
              <span className="text-violet-soft transition-transform duration-300 group-hover:scale-110">
                <IconChat />
              </span>
              <p className="mt-4 font-display text-[17px] font-bold text-paper">
                Comunidad y code review
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Canal por módulo, sesiones de revisión de código en vivo y resolución de dudas en
                menos de 24 h.
              </p>
            </div>
          </Reveal>

          {/* LTS */}
          <Reveal className="lg:col-span-2" delay={80}>
            <div className="group h-full rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-rose/50">
              <span className="text-rose transition-transform duration-300 group-hover:rotate-6">
                <IconShield />
              </span>
              <p className="mt-4 font-display text-[17px] font-bold text-paper">
                Vigente por años
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                .NET 10 es LTS con soporte hasta noviembre de 2028. Actualizaciones incluidas
                durante todo el ciclo de vida.
              </p>
            </div>
          </Reveal>

          {/* certificado */}
          <Reveal className="lg:col-span-2" delay={160}>
            <div className="group h-full rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber/50">
              <span className="text-amber transition-transform duration-300 group-hover:-rotate-12">
                <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="9" r="5.5" />
                  <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7M12 6.5v3l2 1.2" />
                </svg>
              </span>
              <p className="mt-4 font-display text-[17px] font-bold text-paper">
                Certificado de experto
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Al completar los 12 módulos y defender el proyecto final, obtienes un certificado
                verificable para tu perfil.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative mx-auto max-w-4xl px-5 py-24 lg:px-8">
      <Reveal>
        <p className="text-center font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-rose">
          05 · Preguntas frecuentes
        </p>
        <h2 className="mt-3 text-center font-display text-4xl font-extrabold tracking-tight text-paper lg:text-[44px]">
          Antes de dar el <span className="text-stroke-amber">primer paso</span>
        </h2>
      </Reveal>

      <div className="mt-12 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={Math.min(i * 70, 280)}>
              <div
                className={
                  "overflow-hidden rounded-xl border transition-colors duration-300 " +
                  (isOpen ? "border-violet/40 bg-ink-900" : "border-line bg-ink-900/60 hover:border-violet/25")
                }
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-mono text-[12px] font-bold text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[16.5px] font-bold text-paper">
                    {f.q}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden
                    className={
                      "shrink-0 text-violet transition-transform duration-300 " +
                      (isOpen ? "rotate-45" : "")
                    }
                  >
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-[52px] pr-8 text-[14.5px] leading-relaxed text-muted sm:px-6 sm:pl-[56px]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
