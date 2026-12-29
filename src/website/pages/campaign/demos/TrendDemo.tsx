import { useRef, useState } from "react";
import { DemoPanel, demoButton, Lesson } from "./DemoPanel";

// Sample data: [temperature in °C, cups of tea sold]
const POINTS: [number, number][] = [
  [4, 176], [6, 158], [7, 171], [9, 149], [11, 152], [12, 128], [14, 137], [16, 113],
  [17, 124], [19, 98], [21, 107], [23, 79], [24, 91], [26, 68], [28, 73], [30, 49],
];
const X_MAX = 32;
const Y_MAX = 200;
const W = 480;
const H = 320;
const PAD = { left: 44, right: 22, top: 14, bottom: 42 };

const sx = (x: number) => PAD.left + (x / X_MAX) * (W - PAD.left - PAD.right);
const sy = (y: number) => H - PAD.bottom - (y / Y_MAX) * (H - PAD.top - PAD.bottom);
const clamp = (y: number) => Math.min(Y_MAX, Math.max(0, Math.round(y)));

type Line = [start: number, end: number]; // cups at 0°C and at X_MAX

const missBy = ([a, b]: Line) =>
  Math.sqrt(POINTS.reduce((sum, [x, y]) => sum + (a + ((b - a) * x) / X_MAX - y) ** 2, 0) / POINTS.length);

const bestLine = (): Line => {
  const mx = POINTS.reduce((s, p) => s + p[0], 0) / POINTS.length;
  const my = POINTS.reduce((s, p) => s + p[1], 0) / POINTS.length;
  const slope = POINTS.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / POINTS.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const start = my - slope * mx;
  return [start, start + slope * X_MAX];
};
const BEST = bestLine();
const BEST_MISS = missBy(BEST);

const at = ([a, b]: Line, x: number) => a + ((b - a) * x) / X_MAX;
const ASK = 15; // °C, a day that is not in the data

const TrendDemo = () => {
  const svg = useRef<SVGSVGElement>(null);
  const [line, setLine] = useState<Line>([80, 110]);
  const [showBest, setShowBest] = useState(false);
  const miss = missBy(line);
  const close = miss < BEST_MISS * 1.12;

  const move = (end: 0 | 1, value: number) =>
    setLine((old) => (end === 0 ? [clamp(value), old[1]] : [old[0], clamp(value)]));

  const drag = (end: 0 | 1) => (event: React.PointerEvent) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    const py = ((event.clientY - box.top) / box.height) * H;
    move(end, ((H - PAD.bottom - py) / (H - PAD.top - PAD.bottom)) * Y_MAX);
  };

  const keys = (end: 0 | 1) => (event: React.KeyboardEvent) => {
    const step = { ArrowUp: 4, ArrowRight: 4, ArrowDown: -4, ArrowLeft: -4 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(end, line[end] + step);
  };

  return (
    <DemoPanel>
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block w-full rounded-lg bg-[#11223D]">
        <g className="fill-[#BCC9DD] text-[13px]">
          {[0, 100, 200].map((y) => (
            <g key={y}>
              <line x1={sx(0)} x2={sx(X_MAX)} y1={sy(y)} y2={sy(y)} stroke="#BCC9DD" strokeOpacity=".2" />
              <text x={sx(0) - 8} y={sy(y) + 4} textAnchor="end">{y}</text>
            </g>
          ))}
          <text x={sx(0) + 6} y={sy(0) - 8}>Cups sold</text>
          {[0, 10, 20, 30].map((x) => <text key={x} x={sx(x)} y={H - 16} textAnchor="middle">{x}°C</text>)}
        </g>
        {POINTS.map(([x, y]) => <line key={x} x1={sx(x)} x2={sx(x)} y1={sy(y)} y2={sy(at(line, x))} stroke="#FFB3BA" strokeWidth="2" />)}
        {POINTS.map(([x, y]) => <circle key={x} cx={sx(x)} cy={sy(y)} r="6" fill="#00E5FF" />)}
        {showBest && <line x1={sx(0)} y1={sy(BEST[0])} x2={sx(X_MAX)} y2={sy(BEST[1])} stroke="#C8FF45" strokeWidth="4" strokeDasharray="9 7" />}
        <line x1={sx(0)} y1={sy(line[0])} x2={sx(X_MAX)} y2={sy(line[1])} stroke="#fff" strokeWidth="4" />
        {([0, 1] as const).map((end) => (
          <g key={end} role="slider" tabIndex={0} aria-orientation="vertical"
            aria-label={end === 0 ? "Left end of your line" : "Right end of your line"}
            aria-valuemin={0} aria-valuemax={Y_MAX} aria-valuenow={line[end]} aria-valuetext={`${line[end]} cups`}
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(end)} onKeyDown={keys(end)}
            className="group cursor-ns-resize touch-none outline-none">
            <circle cx={sx(end * X_MAX)} cy={sy(line[end])} r="30" fill="transparent" />
            <circle cx={sx(end * X_MAX)} cy={sy(line[end])} r="13" fill="#fff" stroke="#315CFF" strokeWidth="5" className="group-focus-visible:stroke-[#C8FF45]" />
          </g>
        ))}
      </svg>
      <p aria-live="polite" className="mt-4 min-h-12 leading-snug">
        <span className="font-medium">Your line misses by about {Math.round(miss)} cups.</span>{" "}
        <span className="text-[#BCC9DD]">
          {close
            ? "That is as good as it gets: the colder the day, the more tea they sell."
            : showBest
              ? `The computer's line misses by about ${Math.round(BEST_MISS)}.`
              : "Smaller is better."}
        </span>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={showBest} onClick={() => setShowBest(!showBest)} className={`${demoButton} bg-[#00E5FF] text-[#080B18] hover:bg-[#8df4ff]`}>
          {showBest ? "Hide the best line" : "Show the best line"}
        </button>
        <span className="text-sm text-[#BCC9DD]">Sample data</span>
      </div>
      <Lesson title={close ? "Now you can predict" : "What the pink lines mean"}>
        {close
          ? `A ${ASK}°C day is not in the data, but your line says about ${Math.round(at(line, ASK))} cups. That helps the shop decide how much milk to buy. It is still an estimate: some days will miss.`
          : `Each one is an error: the gap between your line's prediction and what the shop really sold. The best line keeps those gaps as small as it can overall. For a ${ASK}°C day, yours predicts ${Math.round(at(line, ASK))} cups and the best line predicts ${Math.round(at(BEST, ASK))}.`}
      </Lesson>
    </DemoPanel>
  );
};

export default TrendDemo;
