import { useEffect, useState } from "react";
import { useProgress, scrollToId } from "../lib/ui";

const LINKS = [
  { id: "ruta", label: "La ruta" },
  { id: "codigo", label: "Código" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "extras", label: "Incluye" },
  { id: "faq", label: "FAQ" },
];

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <path
        d="M16 2 29 9.5v15L16 30 3 24.5v-15z"
        fill="#101830"
        stroke="#8F7BFF"
        strokeWidth="2"
      />
      <path d="M16 6.5 24.5 11.4v9.2L16 25.5l-8.5-4.9v-9.2z" fill="none" stroke="#2b3560" />
      <text
        x="16"
        y="20.5"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10.5"
        fontWeight="700"
        fill="#FFB224"
      >
        10
      </text>
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { percent } = useProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 " +
        (scrolled ? "bg-ink/90 shadow-[0_10px_40px_rgba(4,7,18,0.55)] backdrop-blur-md" : "bg-transparent")
      }
    >
      {/* barra de progreso de lectura */}
      <div className="absolute left-0 top-0 h-[3px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-violet via-teal to-amber transition-[width] duration-150"
          style={{ width: progress + "%" }}
        />
      </div>

      <nav className="mx-auto flex h-[68px] max-w-7xl items-center gap-6 px-5 lg:px-8">
        <button
          onClick={() => scrollToId("inicio")}
          className="group flex items-center gap-2.5"
          aria-label="Ir al inicio"
        >
          <span className="transition-transform duration-300 group-hover:rotate-[18deg]">
            <Logo />
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-paper">
            ruta<span className="text-violet">.net</span>10
          </span>
        </button>

        <div className="mx-auto hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToId(l.id)}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-muted transition-all duration-200 hover:bg-ink-700/70 hover:text-paper"
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollToId("ruta")}
          className="group relative flex items-center gap-2.5 rounded-full border border-line bg-ink-900/80 py-1.5 pl-2 pr-3.5 transition-colors hover:border-violet/60"
          title="Tu progreso en la ruta"
        >
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
            <circle cx="13" cy="13" r="10" fill="none" stroke="#222c4d" strokeWidth="3" />
            <circle
              cx="13"
              cy="13"
              r="10"
              fill="none"
              stroke={percent >= 100 ? "#38d6be" : "#8f7bff"}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 10}
              strokeDashoffset={2 * Math.PI * 10 * (1 - percent / 100)}
              transform="rotate(-90 13 13)"
              className="transition-all duration-500"
            />
          </svg>
          <span className="font-mono text-[12px] font-medium text-paper">
            {percent}
            <span className="text-faint">%</span>
          </span>
        </button>
      </nav>
    </header>
  );
}
