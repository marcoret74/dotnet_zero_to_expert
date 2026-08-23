import { Reveal } from "../lib/ui";

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  color: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#101830" stroke={color} strokeWidth={1.4} />
      <rect x={x} y={y} width={4} height={h} rx={2} fill={color} />
      <text
        x={x + 16}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4.5)}
        fontFamily="JetBrains Mono, monospace"
        fontSize="12.5"
        fontWeight="700"
        fill="#e9edf8"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + 16}
          y={y + h / 2 + 15}
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fill="#8b96b8"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({
  d,
  color = "#3a4670",
  dashed = false,
  anim = false,
}: {
  d: string;
  color?: string;
  dashed?: boolean;
  anim?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeDasharray={dashed ? "5 6" : undefined}
      className={anim ? "animate-dash" : undefined}
      markerEnd="url(#arrowhead)"
    />
  );
}

function FlowDot({ path, color, dur, delay }: { path: string; color: string; dur: string; delay: string }) {
  return (
    <circle r={3.6} fill={color}>
      <animateMotion dur={dur} begin={delay} repeatCount="indefinite" path={path} />
    </circle>
  );
}

export default function Architecture() {
  return (
    <section id="arquitectura" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal>
        <div className="max-w-3xl">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-amber">
            03 · La arquitectura del proyecto final
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-paper lg:text-[44px]">
            Un e-commerce que habla
            <br />
            <span className="text-stroke-amber">en eventos.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            CQRS con Mediatr en la API, dominio protegido por agregados DDD, persistencia con EF
            Core y efectos secundarios — emails, inventario, facturación — desacoplados a través de
            RabbitMQ con patrón outbox. Así se ve en el módulo 12:
          </p>
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-12 overflow-x-auto rounded-xl border border-line bg-ink-900/70 p-4 sm:p-6">
          <svg viewBox="0 0 980 500" className="min-w-[860px]" role="img" aria-label="Diagrama de arquitectura: Blazor y SPA llaman a la API ASP.NET Core; MediatR ejecuta el comando, EF Core persiste en PostgreSQL con outbox, y RabbitMQ distribuye OrderPlaced a tres consumers.">
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 z" fill="#5a6794" />
              </marker>
            </defs>

            {/* etiquetas de zona */}
            <text x={24} y={42} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="3" fill="#5f6a8c">
              CLIENTES
            </text>
            <text x={230} y={42} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="3" fill="#5f6a8c">
              BORDE · API
            </text>
            <text x={500} y={42} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="3" fill="#5f6a8c">
              APLICACIÓN · CQRS
            </text>
            <text x={770} y={42} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="3" fill="#5f6a8c">
              DATOS
            </text>
            <text x={420} y={252} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="3" fill="#5f6a8c">
              INTEGRACIÓN ASÍNCRONA
            </text>

            {/* fila superior */}
            <Box x={24} y={70} w={170} h={64} title="Blazor Web App" sub="SSR + streaming" color="#38d6be" />
            <Box x={24} y={152} w={170} h={64} title="SPA / Móvil" sub="cliente externo" color="#38d6be" />
            <Box x={230} y={110} w={180} h={72} title="API ASP.NET Core 10" sub="JWT · rate limit · OpenAPI" color="#8f7bff" />
            <Box x={450} y={110} w={180} h={72} title="MediatR · CQRS" sub="commands / queries" color="#ffb224" />
            <Box x={670} y={110} w={130} h={72} title="EF Core 10" sub="agregados → tablas" color="#8f7bff" />
            <Box x={840} y={110} w={116} h={72} title="PostgreSQL" sub="Store DB" color="#38d6be" />

            {/* fila inferior */}
            <Box x={450} y={286} w={180} h={64} title="Outbox (EF Core)" sub="eventos durables" color="#ff6e9c" />
            <Box x={670} y={270} w={130} h={96} title="RabbitMQ" sub="exchange · fan-out" color="#ffb224" />
            <Box x={840} y={230} w={116} h={52} title="Emails" sub="OrderPlaced" color="#8f7bff" />
            <Box x={840} y={296} w={116} h={52} title="Inventario" sub="OrderPlaced" color="#8f7bff" />
            <Box x={840} y={362} w={116} h={52} title="Facturación" sub="OrderPlaced" color="#8f7bff" />

            {/* pulsos del broker */}
            <circle cx={735} cy={318} r={26} fill="none" stroke="#ffb224" strokeWidth="1.2" opacity="0.5" className="animate-ring" />
            <circle cx={735} cy={318} r={26} fill="none" stroke="#ffb224" strokeWidth="1.2" opacity="0.35" className="animate-ring" style={{ animationDelay: "0.8s" }} />

            {/* flechas síncronas */}
            <Arrow d="M194 102 C 214 102, 212 138, 228 140" />
            <Arrow d="M194 184 C 214 184, 212 152, 228 150" />
            <Arrow d="M410 146 L 448 146" />
            <Arrow d="M630 146 L 668 146" />
            <Arrow d="M800 146 L 838 146" />

            {/* flujo asíncrono */}
            <Arrow d="M540 182 L 540 284" color="#ff6e9c" dashed anim />
            <Arrow d="M630 318 L 668 318" color="#ffb224" dashed anim />
            <Arrow d="M800 300 C 822 300, 820 256, 838 256" color="#ffb224" dashed anim />
            <Arrow d="M800 318 L 838 322" color="#ffb224" dashed anim />
            <Arrow d="M800 336 C 822 336, 820 388, 838 388" color="#ffb224" dashed anim />

            {/* puntos en movimiento */}
            <FlowDot path="M228 146 L 448 146 L 668 146 L 838 146" color="#bcaeff" dur="3.2s" delay="0s" />
            <FlowDot path="M540 182 L 540 284 L 668 318" color="#ff9dbe" dur="2.6s" delay="0.4s" />
            <FlowDot path="M800 318 C 822 310, 824 262, 838 256" color="#ffd27a" dur="2.2s" delay="0.9s" />
            <FlowDot path="M800 320 L 838 322" color="#ffd27a" dur="2s" delay="1.5s" />
            <FlowDot path="M800 334 C 822 340, 824 384, 838 388" color="#ffd27a" dur="2.4s" delay="1.2s" />

            {/* leyenda */}
            <g fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#8b96b8">
              <line x1={24} y1={462} x2={54} y2={462} stroke="#5a6794" strokeWidth="1.8" />
              <text x={62} y={466}>llamada síncrona (HTTP / SQL)</text>
              <line x1={310} y1={462} x2={340} y2={462} stroke="#ffb224" strokeWidth="1.8" strokeDasharray="5 6" />
              <text x={348} y={466}>evento de integración (RabbitMQ)</text>
              <circle cx={618} cy={462} r={4} fill="#bcaeff" />
              <text x={630} y={466}>mensaje en tránsito</text>
            </g>
          </svg>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          {
            n: "I",
            c: "text-violet-soft",
            b: "border-violet/30",
            t: "El comando manda",
            d: "La API recibe CreateOrderCommand, MediatR lo enruta al handler y el agregado valida las reglas de negocio antes de tocar la base de datos.",
          },
          {
            n: "II",
            c: "text-rose",
            b: "border-rose/30",
            t: "Nada se pierde",
            d: "OrderPlaced se guarda en la tabla outbox dentro de la misma transacción que el pedido. Un worker la publica a RabbitMQ: si el broker está caído, el evento espera.",
          },
          {
            n: "III",
            c: "text-amber",
            b: "border-amber/30",
            t: "Cada consumer, su mundo",
            d: "Emails, inventario y facturación reaccionan al mismo evento de forma independiente, con retry, circuit breaker y dead letter si algo falla.",
          },
        ].map((k, i) => (
          <Reveal key={k.n} delay={i * 110}>
            <div
              className={
                "h-full rounded-xl border-l-2 bg-ink-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-ink-900 " +
                k.b
              }
            >
              <span className={"font-display text-[15px] font-extrabold " + k.c}>{k.n}</span>
              <h3 className="mt-2 font-display text-[19px] font-bold text-paper">{k.t}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{k.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
