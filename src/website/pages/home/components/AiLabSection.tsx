import { Link } from "react-router-dom";
import { Rack } from "../../intel-ai-lab/Rack";

const FACTS = [
  { value: "24 GB", label: "NVIDIA RTX PRO 4000 Blackwell GPU" },
  { value: "2 × Xeon® 6", label: "processors in each server" },
  { value: "30", label: "students working at once" },
];

/** Home page: the Intel® Unnati Multidisciplinary AI Lab, with the lab's rack drawn to rack units. */
const AiLabSection = () => (
  <section id="ai-lab" className="relative overflow-hidden bg-[#0a1730] py-16 text-white md:py-24" aria-labelledby="home-ai-lab">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_26rem_at_15%_40%,rgba(0,113,197,.35),transparent)]" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <Link to="/intel-unnati-ai-lab" className="mx-auto block w-full max-w-md rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ad1ff]" aria-label="See the lab's hardware">
        <Rack />
      </Link>

      <div>
        <p className="text-sm font-medium text-[#5ad1ff]">New at LBEF</p>
        <h2 id="home-ai-lab" className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] md:text-5xl">
          Intel® Unnati Multidisciplinary AI Lab
        </h2>
        <p className="mt-5 max-w-[56ch] leading-relaxed text-slate-300 md:text-lg">
          Our own AI servers, on campus. Students from IT, business, healthcare and engineering train, test and run
          machine learning, deep learning and computer vision models here, instead of only reading about them.
        </p>

        <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
          {FACTS.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block text-lg font-semibold sm:text-xl md:text-2xl">{f.value}</span>
                <span className="mt-1 block text-xs leading-snug text-slate-400 md:text-sm">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/intel-unnati-ai-lab" className="rounded-full bg-white px-6 py-3 font-medium text-[#0a1730] transition-colors hover:bg-sky-50">
            Explore the AI Lab
          </Link>
          <Link to="/intel-unnati-ai-lab#software" className="rounded-full px-6 py-3 font-medium text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">
            See the software
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default AiLabSection;
