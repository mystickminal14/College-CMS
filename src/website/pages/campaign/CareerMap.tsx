import type { Programme } from "./programmes";

/** Career routes drawn like a transit map: one starting point, three lines, a stop for each role. */
const CareerMap = ({ routes }: { routes: Programme["careers"] }) => (
  <div className="mt-12 md:mt-16">
    <p className="campaign-display inline-flex items-center gap-3 rounded-full bg-(--on-accent) px-5 py-3 text-lg font-bold text-(--accent)">Your degree</p>
    <ul className="ml-6 border-l-4 border-current md:ml-8">
      {routes.map((route, r) => (
        <li key={route.title} className={`relative pt-10 md:pt-12 ${r === routes.length - 1 ? "campaign-last-route" : ""}`}>
          <h3 className="campaign-display ml-9 text-xl font-bold leading-tight tracking-[-0.02em] sm:text-2xl md:ml-14">{route.title}</h3>
          <div className="relative mt-4">
            <span aria-hidden="true" className="campaign-line-draw absolute -left-1 top-5.5 h-1 w-11 bg-current md:top-3 md:w-full" />
            <ul className="ml-9 grid gap-y-1 border-l-4 border-current md:ml-14 md:grid-cols-3 md:gap-x-6 md:border-0">
              {route.roles.map((role) => (
                <li key={role} className="relative py-2 pl-7 md:p-0">
                  <span aria-hidden="true" className="absolute -left-3.5 top-3 block h-6 w-6 rounded-full border-4 border-current bg-(--accent) md:relative md:left-0 md:top-0.5" />
                  <span className="campaign-display block text-[1.45rem] font-bold leading-tight tracking-[-0.03em] md:mt-4 md:text-[clamp(1.4rem,2.3vw,2.1rem)]">{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default CareerMap;
