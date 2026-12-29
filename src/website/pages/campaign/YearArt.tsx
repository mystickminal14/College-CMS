import type { ProgrammeKey } from "./programmes";

/** Drawings that grow more capable from year 1 to year 3. Decorative; they use the panel's text colour. */

const Network = ({ level }: { level: number }) => {
  const layers = [[3, 1], [3, 4, 2], [3, 5, 5, 2]][level - 1];
  const at = (l: number, i: number) => {
    const x = 30 + (l * 260) / (layers.length - 1);
    return [x, 110 + (i - (layers[l] - 1) / 2) * 42];
  };
  return (
    <>
      {layers.slice(1).flatMap((n, l) => Array.from({ length: n }, (_, i) => Array.from({ length: layers[l] }, (_, j) => {
        const [x1, y1] = at(l, j);
        const [x2, y2] = at(l + 1, i);
        return <line key={`${l}-${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity=".35" />;
      })))}
      {layers.flatMap((n, l) => Array.from({ length: n }, (_, i) => {
        const [x, y] = at(l, i);
        return <circle key={`${l}-${i}`} cx={x} cy={y} r="12" fill={(l + i) % 3 === 0 ? "currentColor" : "var(--panel)"} />;
      }))}
    </>
  );
};

const Defence = ({ level }: { level: number }) => (
  <>
    {[46, 74, 102].slice(0, level).map((r, i) => (
      <g key={r}>
        <circle cx="160" cy="110" r={r} fill="none" strokeDasharray={i === 1 ? "10 8" : undefined} strokeWidth={i === level - 1 ? 5 : 2} />
        {[0, 1, 2].slice(0, i + 1).map((k) => {
          const a = k * 2.2 + i * 1.1 - 0.7;
          return <circle key={k} cx={160 + Math.cos(a) * r} cy={110 + Math.sin(a) * r} r="8" fill="currentColor" stroke="none" />;
        })}
      </g>
    ))}
    <path d="M149 106v-8a11 11 0 0 1 22 0v8" fill="none" strokeWidth="5" />
    <rect x="142" y="106" width="36" height="26" rx="4" fill="currentColor" stroke="none" />
  </>
);

const DOTS = [[20, 178], [52, 150], [78, 164], [106, 128], [138, 136], [168, 102], [196, 112], [222, 80]];
const Forecast = ({ level }: { level: number }) => (
  <>
    <path d="M8 8v196h304" fill="none" strokeOpacity=".5" />
    {level === 3 && <path d="M222 82L306 14V74Z" fill="currentColor" fillOpacity=".2" stroke="none" />}
    {level >= 2 && <path d="M14 180L228 82" fill="none" strokeWidth="4" />}
    {level === 3 && <path d="M228 82L306 44" fill="none" strokeWidth="4" strokeDasharray="8 8" />}
    {DOTS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill={level === 1 ? "var(--panel)" : "currentColor"} />)}
  </>
);

const ART = { ai: Network, cyber: Defence, data: Forecast };

export const YearArt = ({ programme, level }: { programme: ProgrammeKey; level: number }) => {
  const Art = ART[programme];
  return (
    <svg viewBox="0 0 320 220" aria-hidden="true" className="h-auto w-full max-w-72 lg:max-w-88" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <Art level={level} />
    </svg>
  );
};
