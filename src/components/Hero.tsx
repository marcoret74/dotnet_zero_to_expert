import { useEffect, useMemo, useRef, useState } from "react";
import { TECHS, TICKER_GLYPH, TOTAL_HOURS, TOTAL_LESSONS, MODULES } from "../data/course";
import { tokenizeLine } from "../lib/highlight";
import { Reveal, scrollToId, useCountUp, useInView, useReducedMotion } from "../lib/ui";

const HERO_TABS: { file: string; code: string }[] = [
  {
    file: "Program.cs",
    code: [
      "var builder = WebApplication.CreateBuilder(args);",
      "",
      "builder.Services",
      "    .AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<Program>())",
      "    .AddMassTransit(x =>",
      "    {",
      "        x.AddConsumer<OrderPlacedConsumer>();",
      "        x.UsingRabbitMq((ctx, cfg) =>",
      '            cfg.Host("rabbitmq://localhost"));',
      "    })",
      "    .AddDbContext<StoreDbContext>(o => o.UseNpgsql(connString));",
      "",
      "var app = builder.Build();",
      "",
      'app.MapGroup("/api/orders").MapOrdersApi();',
      "app.Run();",
    ].join("\n"),
  },
  {
    file: "Order.cs",
    code: [
      "public sealed class Order : AggregateRoot",
      "{",
      "    public static Order Create(CustomerId customer)",
      "    {",
      "        var order = new Order(customer);",
      "        order.Raise(new OrderCreated(order.Id, customer));",
      "        return order;",
      "    }",
      "",
      "    public void AddLine(ProductId p, int qty, Money price)",
      "    {",
      "        if (Status is not OrderStatus.Created)",
      '            throw new DomainException("Pedido cerrado.");',
      "        Total = Total.Add(price.Multiply(qty));",
      "    }",
      "}",
    ].join("\n"),
  },
  {
    file: "OrderConsumer.cs",
    code: [
      "public sealed class OrderPlacedConsumer(",
      "    INotificationSender notifications)",
      "    : IConsumer<OrderPlaced>",
      "{",
      "    public async Task Consume(ConsumeContext<OrderPlaced> ctx)",
      "    {",
      "        await notifications.SendOrderConfirmationAsync(",
      "            ctx.Message.OrderId, ctx.CancellationToken);",
      "    }",
      "}",
    ].join("\n"),
  },
];

const TERMINAL_LINES = [
  { t: "$ dotnet run --project src/Store.Api", c: "text-paper" },
  { t: "info: Building Store.Api.csproj ...", c: "text-muted" },
  { t: "info: Now listening on: https://localhost:7101", c: "text-teal" },
  { t: "dbug: MassTransit ready · rabbitmq://localhost/order_placed", c: "text-violet-soft" },
  { t: "info: POST /api/orders → 201 Created (34 ms)", c: "text-amber-soft" },
  { t: "info: OrderPlaced publicado · 3 consumers notificados", c: "text-teal" },
];

function useTypewriter(full: string, speed = 14) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced) {
      setN(full.length);
      return;
    }
    setN(0);
    let i = 0;
    const id = window.setInterval(() => {
      i = Math.min(full.length, i + 3);
      setN(i);
      if (i >= full.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [full, reduced, speed]);

  return { shown: full.slice(0, n), done: n >= full.length };
}

function TypedCode({ code }: { code: string }) {
  const { shown, done } = useTypewriter(code);
  const lines = useMemo(
    () => (done ? code : shown).split("\n").map((l) => tokenizeLine(l)),
    [code, shown, done],
  );

  return (
    <pre className="min-h-[300px] overflow-hidden font-mono text-[12px] leading-[1.7] text-paper/90 sm:text-[12.5px]">
      <code>
        {lines.map((tokens, i) => (
          <div key={i} className="flex min-w-max pr-4">
            <span className="w-9 shrink-0 select-none pr-3 text-right text-faint/60">{i + 1}</span>
            <span>
              {tokens.length === 0 && i === lines.length - 1 && !done ? (
                <span className="inline-block h-[15px] w-[8px] translate-y-[2px] animate-caret bg-amber" />
              ) : tokens.length === 0 ? (
                "\u00A0"
              ) : (
                tokens.map((t, j) => (
                  <span key={j} className={t.cls ?? undefined}>
                    {t.text}
                  </span>
                ))
              )}
              {i === lines.length - 1 && !done && tokens.length > 0 && (
                <span className="ml-0.5 inline-block h-[15px] w-[8px] translate-y-[2px] animate-caret bg-amber" />
              )}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
}

const GLYPHS = [
  { t: "{ }", x: "3%", y: "18%", s: "text-4xl", d: "0s", r: "-8deg", c: "text-violet/25" },
  { t: "=>", x: "44%", y: "6%", s: "text-3xl", d: "1.2s", r: "6deg", c: "text-amber/25" },
  { t: "<T/>", x: "90%", y: "16%", s: "text-3xl", d: "0.6s", r: "10deg", c: "text-teal/25" },
  { t: "async", x: "6%", y: "74%", s: "text-2xl", d: "1.8s", r: "-6deg", c: "text-teal/20" },
  { t: ";", x: "95%", y: "66%", s: "text-5xl", d: "0.3s", r: "0deg", c: "text-violet/25" },
  { t: "::", x: "52%", y: "88%", s: "text-3xl", d: "2.2s", r: "8deg", c: "text-rose/20" },
];

export default function Hero() {
  const [tab, setTab] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const stats = useInView<HTMLDivElement>(0.4);

  const mods = useCountUp(MODULES.length, stats.inView, 900);
  const lessons = useCountUp(TOTAL_LESSONS, stats.inView, 1400);
  const hours = useCountUp(TOTAL_HOURS, stats.inView, 1400);
  const retos = useCountUp(30, stats.inView, 1100);

  return (
    <section id="inicio" className="relative overflow-hidden pb-10 pt-[108px]">
      {/* glifos flotantes */}
      {GLYPHS.map((g, i) => (
        <span
          key={i}
          aria-hidden
          className={
            "pointer-events-none absolute select-none font-mono font-bold " +
            g.s +
            " " +
            g.c +
            " animate-floaty"
          }
          style={{ left: g.x, top: g.y, animationDelay: g.d, ["--rot" as never]: g.r }}
        >
          {g.t}
        </span>
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:px-8">
        {/* -------- columna texto -------- */}
        <div className="relative z-10">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {["LTS hasta 2028", "C# 14", "Proyecto: e-commerce real"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-line bg-ink-900/70 px-3 py-1 font-mono text-[11.5px] font-medium tracking-wide text-teal"
                >
                  {b}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="font-display text-[clamp(2.6rem,6.2vw,4.9rem)] font-extrabold leading-[0.98] tracking-tight text-paper">
              De cero a{" "}
              <span className="text-stroke transition-colors duration-500 hover:text-violet">
                arquitecto
              </span>
              <br />
              <span className="text-amber">.NET 10</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              La ruta completa: <strong className="font-semibold text-paper">C# 14</strong>,{" "}
              <strong className="font-semibold text-paper">ASP.NET Core</strong>, principios{" "}
              <strong className="font-semibold text-paper">SOLID</strong>, patrones de diseño,{" "}
              <strong className="font-semibold text-paper">DDD</strong>, CQRS con{" "}
              <strong className="font-semibold text-paper">MediatR</strong> y mensajería con{" "}
              <strong className="font-semibold text-paper">RabbitMQ</strong> — terminando en una API
              profesional y páginas modernas con Blazor.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToId("ruta")}
                className="group relative overflow-hidden rounded-lg bg-amber px-6 py-3.5 font-display text-[15px] font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Empezar la ruta
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </svg>
                </span>
                <span className="absolute inset-0 -translate-x-full bg-amber-soft transition-transform duration-300 group-hover:translate-x-0" />
              </button>
              <button
                onClick={() => scrollToId("codigo")}
                className="rounded-lg border border-line bg-ink-900/60 px-6 py-3.5 font-display text-[15px] font-bold text-paper transition-all duration-200 hover:border-violet/70 hover:bg-ink-800"
              >
                Ver código real
              </button>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <p className="mt-7 font-mono text-[12px] text-faint">
              <span className="text-teal">$</span> sin relleno teórico — cada concepto termina en
              código que compila
            </p>
          </Reveal>
        </div>

        {/* -------- IDE -------- */}
        <Reveal delay={200} className="relative z-10">
          <div className="relative overflow-hidden rounded-xl border border-line bg-ink-900 shadow-[0_30px_80px_rgba(3,6,16,0.7)]">
            {/* scanline sutil */}
            <div className="pointer-events-none absolute left-0 h-24 w-full animate-scan bg-gradient-to-b from-transparent via-violet/[0.05] to-transparent" />

            {/* barra de título */}
            <div className="flex items-center gap-2 border-b border-line-soft bg-ink-850 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rose/80" />
              <span className="h-3 w-3 rounded-full bg-amber/80" />
              <span className="h-3 w-3 rounded-full bg-teal/80" />
              <span className="ml-3 font-mono text-[11px] text-faint">
                Store.sln — Visual Studio Code
              </span>
            </div>

            {/* tabs */}
            <div className="flex items-end gap-1 border-b border-line-soft bg-ink-900 px-3 pt-2">
              {HERO_TABS.map((f, i) => (
                <button
                  key={f.file}
                  onClick={() => setTab(i)}
                  className={
                    "relative rounded-t-md px-3.5 pb-2 pt-2 font-mono text-[11.5px] transition-colors " +
                    (tab === i
                      ? "bg-ink-800 text-paper"
                      : "text-faint hover:bg-ink-850 hover:text-muted")
                  }
                >
                  <span className="mr-1.5 text-violet">#</span>
                  {f.file}
                  {tab === i && (
                    <span className="absolute inset-x-2 top-0 h-[2px] rounded-full bg-violet" />
                  )}
                </button>
              ))}
            </div>

            {/* código */}
            <div className="bg-ink-800/60 px-2 py-4">
              <TypedCode code={HERO_TABS[tab].code} />
            </div>

            {/* status bar */}
            <div className="flex items-center justify-between border-t border-line-soft bg-violet/15 px-4 py-1.5 font-mono text-[10.5px] text-violet-soft">
              <span className="flex items-center gap-3">
                <span>⎇ main*</span>
                <span>C# 14</span>
                <span>.NET 10</span>
              </span>
              <span className="flex items-center gap-3">
                <span>UTF-8</span>
                <span>Ln {HERO_TABS[tab].code.split("\n").length}</span>
              </span>
            </div>

            {/* terminal */}
            <div className="border-t border-line bg-[#080b16] px-4 py-3.5">
              {TERMINAL_LINES.map((l, i) => (
                <div
                  key={l.t}
                  className={"tline font-mono text-[11.5px] leading-[1.8] " + l.c}
                  style={{ animationDelay: 600 + i * 420 + "ms" }}
                >
                  {l.t}
                </div>
              ))}
              <span className="mt-1 inline-block h-[13px] w-[7px] animate-caret bg-teal" />
            </div>
          </div>
        </Reveal>
      </div>

      {/* -------- stats -------- */}
      <div ref={stats.ref} className="mx-auto mt-16 max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {[
              { v: mods, suffix: "", label: "módulos guiados", c: "text-violet-soft" },
              { v: lessons, suffix: "", label: "lecciones en video", c: "text-amber" },
              { v: hours, suffix: "h", label: "de contenido y práctica", c: "text-teal" },
              { v: retos, suffix: "+", label: "retos con tests", c: "text-rose" },
            ].map((s) => (
              <div
                key={s.label}
                className="group bg-ink-900/90 px-6 py-6 transition-colors duration-300 hover:bg-ink-800"
              >
                <div
                  className={
                    "font-display text-4xl font-extrabold tracking-tight lg:text-5xl " + s.c
                  }
                >
                  {s.v}
                  {s.suffix}
                </div>
                <div className="mt-1.5 text-[13px] font-medium text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* -------- ticker -------- */}
      <div className="ticker-mask relative mt-14 overflow-hidden border-y border-line-soft bg-ink-900/60 py-4">
        <div className="animate-ticker flex w-max items-center gap-8">
          {[...TECHS, ...TECHS].map((t, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-display text-[15px] font-bold tracking-wide text-muted transition-colors hover:text-paper">
                {t}
              </span>
              <span className="text-violet/60">{TICKER_GLYPH}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
