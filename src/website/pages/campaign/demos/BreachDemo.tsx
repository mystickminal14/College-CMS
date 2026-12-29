import { useState } from "react";
import { DemoPanel, demoButton, Lesson } from "./DemoPanel";

type State = "healthy" | "infected" | "isolated";

// A small office network: position of each computer, and the cables between them.
const NODES: [number, number][] = [
  [60, 60], [170, 40], [290, 56], [410, 44], [100, 150], [220, 130], [340, 146], [430, 140], [50, 240], [160, 236], [280, 226], [390, 236], [110, 300], [240, 304], [350, 306],
];
const CABLES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [4, 8], [4, 9], [5, 10], [6, 10], [7, 11], [8, 12], [9, 12], [9, 13], [10, 14], [11, 14], [13, 14],
];
const START = 5;

const neighbours = (i: number) => CABLES.filter((c) => c.includes(i)).map(([a, b]) => (a === i ? b : a));
const fresh = (): State[] => NODES.map((_, i) => (i === START ? "infected" : "healthy"));
const atRisk = (net: State[]) =>
  net.flatMap((s, i) => (s === "healthy" && neighbours(i).some((n) => net[n] === "infected") ? [i] : []));

const pick = (list: number[]) => list[Math.floor(Math.random() * list.length)];

const COLOUR: Record<State, string> = { healthy: "#F5F7FA", infected: "#FF4D5E", isolated: "#C8FF45" };

const BreachDemo = () => {
  const [net, setNet] = useState(fresh);
  const [last, setLast] = useState<{ cut: number; hit: boolean } | null>(null);
  const risk = atRisk(net);
  const over = risk.length === 0;
  const saved = net.filter((s) => s !== "infected").length;

  const restart = () => {
    setNet(fresh());
    setLast(null);
  };

  const isolate = (i: number) => {
    if (over || net[i] !== "healthy") return;
    const next = [...net];
    next[i] = "isolated";
    const cut = neighbours(i).filter((n) => net[n] !== "isolated").length;
    const targets = atRisk(next);
    setLast({ cut, hit: targets.length > 0 });
    if (targets.length) next[pick(targets)] = "infected";
    setNet(next);
  };

  return (
    <DemoPanel>
      <svg viewBox="0 0 480 345" className="block w-full select-none" role="group" aria-label="Office network">
        {CABLES.map(([a, b]) => {
          const hot = net[a] === "infected" && net[b] === "infected";
          const cut = net[a] === "isolated" || net[b] === "isolated";
          return <line key={`${a}-${b}`} strokeDasharray={cut ? "2 9" : undefined} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={hot ? "#FF4D5E" : "#F5F7FA"} strokeOpacity={hot ? 0.9 : 0.25} strokeWidth="2" />;
        })}
        {NODES.map(([x, y], i) => {
          const open = !over && net[i] === "healthy";
          return (
            <g key={i} role="button" tabIndex={open ? 0 : -1} aria-disabled={!open}
              aria-label={`Computer ${i + 1}, ${net[i]}${risk.includes(i) ? ", at risk" : ""}`}
              onClick={() => isolate(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); isolate(i); } }}
              className={`group outline-none ${open ? "cursor-pointer" : ""}`}>
              <circle cx={x} cy={y} r="27" fill="transparent" />
              {risk.includes(i) && <circle cx={x} cy={y} r="22" fill="none" stroke="#FF4D5E" strokeWidth="2" strokeDasharray="4 5" />}
              <circle cx={x} cy={y} r="15" fill={net[i] === "healthy" ? "#1b2340" : COLOUR[net[i]]} stroke={COLOUR[net[i]]} strokeWidth="3"
                className="transition-[fill] duration-300 group-hover:stroke-[#C8FF45] group-focus-visible:stroke-[#C8FF45]" />
              {net[i] === "isolated" && <path d={`M${x - 6} ${y} l4 5 l8 -9`} fill="none" stroke="#080B18" strokeWidth="3" />}
              {net[i] === "infected" && <path d={`M${x - 5} ${y - 5} l10 10 m0 -10 l-10 10`} stroke="#080B18" strokeWidth="3" />}
            </g>
          );
        })}
      </svg>
      <p aria-live="polite" className="mt-4 min-h-12 font-medium leading-snug">
        {over
          ? `Attack contained. You saved ${saved} of ${NODES.length} computers.${saved < 11 ? " Try blocking the busiest routes first." : " That is how a defender thinks."}`
          : `${saved} of ${NODES.length} computers are safe. ${risk.length} could be hit next.`}
      </p>
      <button type="button" onClick={restart} className={`${demoButton} mt-3 ${over ? "bg-[#C8FF45] text-[#080B18] hover:bg-[#dbff85]" : "bg-white/10 hover:bg-white/20"}`}>
        {over ? "Play again" : "Start over"}
      </button>
      {over ? (
        <Lesson title="Why it stopped">Malware travels through connections. Once every route is cut, it has nowhere left to go. Real response teams isolate devices first, then clean them and find out how the attacker got in.</Lesson>
      ) : last ? (
        <Lesson title={`You cut ${last.cut} ${last.cut === 1 ? "connection" : "connections"}`}>An isolated computer cannot be infected or pass the attack on.{last.hit ? " The attack took another route, so think about where it could go next." : ""}</Lesson>
      ) : (
        <Lesson title="How it spreads">The attack can only move along a cable to a computer beside it. Dashed red rings show which ones it can reach next.</Lesson>
      )}
    </DemoPanel>
  );
};

export default BreachDemo;
