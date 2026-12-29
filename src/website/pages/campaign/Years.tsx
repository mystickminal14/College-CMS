import type { Programme } from "./programmes";
import { YearArt } from "./YearArt";

const PANELS = [
  { background: "#FFFFFF", color: "#080B18" },
  { background: "#080B18", color: "#F5F7FA" },
  { background: "var(--accent)", color: "var(--on-accent)" },
];

/** Three year panels that stack over each other while scrolling. The drawing grows with each year. */
const Years = ({ programme }: { programme: Programme }) => (
  <ol className="mt-14 space-y-5">
    {programme.years.map((year, i) => (
      <li key={year.title} className="campaign-panel grid gap-7 rounded-3xl p-6 sm:p-9 lg:grid-cols-[1.05fr_1fr_1.1fr] lg:items-center lg:gap-12 lg:p-12"
        style={{ ...PANELS[i], "--panel": PANELS[i].background, "--i": i } as React.CSSProperties}>
        <div>
          <p className="font-semibold">Year {i + 1}</p>
          <h3 className="campaign-display mt-1 text-4xl font-bold leading-none tracking-[-0.04em] sm:text-5xl">{year.title}</h3>
          <p className="mt-4 max-w-[38ch] text-lg leading-relaxed">{year.text}</p>
        </div>
        <YearArt programme={programme.key} level={i + 1} />
        <ul className="space-y-3 text-lg font-semibold leading-snug">
          {year.modules.map((m) => <li key={m} className="border-l-4 border-current pl-4">{m}</li>)}
        </ul>
      </li>
    ))}
  </ol>
);

export default Years;
