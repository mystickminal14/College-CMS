import graduates from "../../../assets/campaign/graduates.webp";
import graduatesSmall from "../../../assets/campaign/graduates-480.webp";
import lab from "../../../assets/campaign/ai-lab.webp";
import labSmall from "../../../assets/campaign/ai-lab-480.webp";
import team from "../../../assets/campaign/team.webp";
import teamSmall from "../../../assets/campaign/team-480.webp";
import Photo from "./Photo";
import type { Programme } from "./programmes";

const ACTION = "mt-auto flex min-h-12 w-full items-center border-b-8 pb-4 pt-5 text-left text-lg font-bold underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
const SIZES = "(min-width: 768px) 30vw, 90vw";
const PHOTO = "aspect-[16/10] w-full object-cover";

const Poster = ({ label, lines, tone, visual, note, children }: {
  label: string; lines: [string, string]; tone: "lime" | "cyan"; visual: React.ReactNode; note: string; children: React.ReactNode;
}) => (
  <li className="campaign-reveal flex flex-col bg-[#080B18] p-5 text-white">
    <p className="font-semibold text-[#00E5FF]">{label}</p>
    <h3 className={`campaign-display mb-6 mt-3 text-[clamp(1.3rem,7vw,1.75rem)] font-bold uppercase leading-[1.08] tracking-[-0.03em] md:text-[1.1rem] lg:text-[1.5rem] xl:text-[1.9rem] ${tone === "lime" ? "text-[#C8FF45]" : "text-[#00E5FF]"}`}>
      <span className="block">{lines[0]}</span>
      <span className="block">{lines[1]}</span>
    </h3>
    {visual}
    <p className="mt-5 leading-relaxed text-[#BCC9DD]">{note}</p>
    {children}
  </li>
);

/** The campaign's three poster messages, from slide 7 of the Spring 2027 strategy deck. */
const Posters = ({ programme, onEnquire }: { programme: Programme; onEnquire: (position: string) => void }) => (
  <ul className="grid gap-5 md:grid-cols-3 lg:gap-8">
    <Poster label="APU Malaysia degree" lines={programme.poster} tone="lime" note="Study in Kathmandu. Your degree is awarded by Asia Pacific University of Technology & Innovation, Malaysia."
      visual={<Photo src={graduates} small={graduatesSmall} alt="Two LBEF graduates in caps and gowns taking a selfie" width={900} height={676} sizes={SIZES} className={PHOTO} />}>
      <a href="#study" className={`${ACTION} border-[#C8FF45]`}>See what you'll study</a>
    </Poster>
    <Poster label="Intel® Unnati AI Lab" lines={["The future", "has a lab."]} tone="cyan" note={programme.labText}
      visual={<Photo src={lab} small={labSmall} alt="Rows of workstations in LBEF's Intel Unnati AI Lab, with the server rack at the back" width={900} height={567} sizes={SIZES} className={PHOTO} />}>
      <button type="button" onClick={() => onEnquire("poster-lab")} className={`${ACTION} border-[#00E5FF]`}>Book a campus visit</button>
    </Poster>
    <Poster label="Corporate Readiness Programme" lines={["Go beyond", "your degree."]} tone="lime" note="Career guidance and access to 50+ industry-relevant certification courses alongside your degree."
      visual={<Photo src={team} small={teamSmall} alt="A group of LBEF students in college shirts with staff" width={900} height={479} sizes={SIZES} className={PHOTO} />}>
      <button type="button" onClick={() => onEnquire("poster-training")} className={`${ACTION} border-[#C8FF45]`}>Ask what's included</button>
    </Poster>
  </ul>
);

export default Posters;
