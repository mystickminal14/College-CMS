import { useState } from "react";
import { FOCUS } from "./ui";
import type { Programme } from "./programmes";

/** Project ideas. Choosing one shows what goes in and what comes out. */
const Projects = ({ items }: { items: Programme["projects"] }) => {
  const [active, setActive] = useState(0);
  const { icon: Icon, input, output, learn } = items[active];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div role="tablist" aria-label="Project ideas" aria-orientation="vertical" className="border-b border-white/20">
        {items.map((p, i) => {
          const on = i === active;
          return (
            <button key={p.title} type="button" role="tab" id={`project-${i}`} aria-selected={on} aria-controls="project-preview" tabIndex={on ? 0 : -1} data-snapshot="tab"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
                if (!step) return;
                e.preventDefault();
                const next = (i + step + items.length) % items.length;
                setActive(next);
                document.getElementById(`project-${next}`)?.focus();
              }}
              className={`block w-full border-t border-white/20 py-5 text-left transition-colors md:py-6 ${on ? "text-(--bright)" : "text-white/65 hover:text-white"} ${FOCUS}`}>
              <span className="campaign-display block text-[clamp(1.6rem,3.6vw,2.9rem)] font-bold leading-[1.05] tracking-[-0.04em]">{p.title}</span>{" "}
              <span className={`mt-2 block text-base leading-relaxed sm:text-lg ${on ? "text-white" : ""}`}>{p.text}</span>
            </button>
          );
        })}
      </div>
      <div id="project-preview" role="tabpanel" aria-labelledby={`project-${active}`} className="self-center lg:sticky lg:top-28">
        <div key={active} className="rounded-3xl border border-white/15 bg-[#111731] p-5 sm:p-7">
          <div className="campaign-in mr-8 rounded-2xl rounded-bl-md bg-white/10 p-5">
            <Icon aria-hidden="true" className="h-9 w-9 text-(--bright)" strokeWidth={1.6} />
            <p className="mt-4 text-sm font-semibold text-[#BCC9DD]">You give it</p>
            <p className="mt-1 text-lg font-semibold leading-snug">{input}</p>
          </div>
          <div className="campaign-out ml-8 mt-4 rounded-2xl rounded-br-md bg-(--accent) p-5 text-(--on-accent)">
            <p className="text-sm font-semibold">It tells you</p>
            <p className="mt-1 text-xl font-bold leading-snug">{output}</p>
          </div>
        </div>
        <p className="mt-4 leading-relaxed"><span className="font-bold">Where you'd learn it:</span> {learn}</p>
        <p className="mt-1 text-sm text-[#BCC9DD]">The project and its answers are examples.</p>
      </div>
    </div>
  );
};

export default Projects;
