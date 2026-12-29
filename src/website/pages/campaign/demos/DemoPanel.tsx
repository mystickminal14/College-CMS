export const demoButton =
  "min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B18]";

/** Frame shared by the three interactive demos. */
export const DemoPanel = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-3xl border border-white/15 bg-[#080B18] p-4 text-white sm:p-6">{children}</div>
);

/** Explains the idea behind what the visitor just did. Changes with the state of the demo. */
export const Lesson = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mt-5 rounded-2xl bg-white/10 p-4 sm:p-5">
    <p className="font-bold">{title}</p>
    <p className="mt-1 leading-relaxed text-[#D5DEEC]">{children}</p>
  </div>
);
