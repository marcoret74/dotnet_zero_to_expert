import { useMemo } from "react";

type Token = { text: string; cls: string | null };

const KEYWORDS = new Set(
  (
    "abstract as await base bool break byte case catch char checked class const continue decimal " +
    "default delegate do double else enum event explicit extern false finally fixed float for foreach " +
    "goto if implicit in int interface internal is lock long namespace new notnull null object operator " +
    "out override params private protected public readonly record ref required return sbyte sealed short " +
    "sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe " +
    "ushort using var virtual void volatile while where yield get set init value file scoped nameof when " +
    "and or not with from select group orderby join let on equals into ascending descending"
  ).split(" "),
);

const LINE_RE = new RegExp(
  [
    '("(?:[^"\\\\]|\\\\.)*"?)', // string
    "(\\/\\/.*)", // line comment
    "('(?:[^'\\\\]|\\\\.)')", // char literal
    "(\\[[A-Za-z][A-Za-z0-9_]*(?:\\([^\\]]*\\))?\\])", // attribute
    "(\\b\\d[\\d_]*(?:\\.\\d+)?[fdmFDML]?\\b)", // number
    "(\\b[A-Za-z_][A-Za-z0-9_]*\\b)", // identifier
  ].join("|"),
  "g",
);

export function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  LINE_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = LINE_RE.exec(line)) !== null) {
    if (m.index > last) tokens.push({ text: line.slice(last, m.index), cls: null });
    const text = m[0];
    let cls: string | null = null;
    if (m[1] !== undefined) cls = "tok-str";
    else if (m[2] !== undefined) cls = "tok-com";
    else if (m[3] !== undefined) cls = "tok-str";
    else if (m[4] !== undefined) cls = "tok-at";
    else if (m[5] !== undefined) cls = "tok-num";
    else if (m[6] !== undefined) {
      if (KEYWORDS.has(text)) cls = "tok-kw";
      else if (/^[A-Z]/.test(text)) cls = "tok-ty";
    }
    tokens.push({ text, cls });
    last = m.index + text.length;
  }
  if (last < line.length) tokens.push({ text: line.slice(last), cls: null });
  return tokens;
}

export function CodeBlock({
  code,
  fromLine = 1,
  className = "",
}: {
  code: string;
  fromLine?: number;
  className?: string;
}) {
  const lines = useMemo(() => {
    return code.split("\n").map((l) => ({
      n: 0,
      tokens: tokenizeLine(l),
    }));
  }, [code]);

  return (
    <pre
      className={
        "overflow-x-auto font-mono text-[12.5px] leading-[1.75] text-paper/90 " + className
      }
    >
      <code>
        {lines.map((line, i) => (
          <div key={i} className="flex min-w-max">
            <span className="w-10 shrink-0 select-none pr-4 text-right text-faint/70">
              {fromLine + i}
            </span>
            <span className="pr-6">
              {line.tokens.length === 0 ? (
                <span>{"\u00A0"}</span>
              ) : (
                line.tokens.map((t, j) =>
                  t.cls ? (
                    <span key={j} className={t.cls}>
                      {t.text}
                    </span>
                  ) : (
                    <span key={j}>{t.text}</span>
                  ),
                )
              )}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
}
