import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useEnquiry } from "../../../context/EnquiryContext";
import Seo from "../../../context/seo";
import { APP_URL } from "../../../constants";
import JsonLd from "../../seo/JsonLd";
import { getCourseSchema } from "../../seo/schemas";
import apu from "../../../assets/campaign/apu.webp";
import basketball from "../../../assets/campaign/basketball.webp";
import basketballSmall from "../../../assets/campaign/basketball-480.webp";
import cabinet from "../../../assets/campaign/network-cabinet.webp";
import cabinetSmall from "../../../assets/campaign/network-cabinet-480.webp";
import cosplay from "../../../assets/campaign/cosplay.webp";
import cosplaySmall from "../../../assets/campaign/cosplay-480.webp";
import expo from "../../../assets/campaign/project-expo.webp";
import expoSmall from "../../../assets/campaign/project-expo-480.webp";
import family from "../../../assets/campaign/family.webp";
import familySmall from "../../../assets/campaign/family-480.webp";
import friends from "../../../assets/campaign/friends.webp";
import friendsSmall from "../../../assets/campaign/friends-480.webp";
import lbef from "../../../assets/campaign/lbef-colour.webp";
import labScreen from "../../../assets/campaign/ai-lab-screen.webp";
import labScreenSmall from "../../../assets/campaign/ai-lab-screen-480.webp";
import lunch from "../../../assets/campaign/lunch.webp";
import lunchSmall from "../../../assets/campaign/lunch-480.webp";
import team from "../../../assets/campaign/team.webp";
import teamSmall from "../../../assets/campaign/team-480.webp";
import CampaignNav from "./CampaignNav";
import CareerMap from "./CareerMap";
import HeroScene from "./HeroScene";
import Photo from "./Photo";
import Posters from "./Posters";
import Projects from "./Projects";
import Years from "./Years";
import BreachDemo from "./demos/BreachDemo";
import TrainDemo from "./demos/TrainDemo";
import TrendDemo from "./demos/TrendDemo";
import { PROGRAMMES, type ProgrammeKey } from "./programmes";
import { track } from "./track";
import { APPLY_URL, BUTTON, FOCUS, H2, MagneticButton, TEXT_LINK, WRAP } from "./ui";
import "./campaign.css";

// The B.Sc. CS enquiry popup from Meritto (declared in index.html), as used on /camp/bsc-cs.
const ENQUIRY_WIDGET = "npfWidget-37b0a5e5264dcf9f208d052c97b65286";
const PHONE = { label: "+977 980-1110200", href: "tel:+9779801110200" };

const DEMOS = { ai: TrainDemo, cyber: BreachDemo, data: TrendDemo };

const FACTS = [["3 years", "full-time, on campus"], ["123 credits", "over 6 semesters"], ["16 weeks", "of internship"], ["Any stream", "after 10+2, with 50% in SEE maths"]];

const LIFE = {
  expo: { src: expo, small: expoSmall, alt: "Visitors looking at a working model at LBEF's Final Year Project Expo", caption: "Final Year Project Expo 2025", width: 900, height: 560 },
  team: { src: team, small: teamSmall, alt: "A group of LBEF students in college shirts with staff", caption: "Students and staff", width: 900, height: 479 },
  basketball: { src: basketball, small: basketballSmall, alt: "Two student basketball teams posing together on court", caption: "LBEF basketball", width: 900, height: 675 },
  friends: { src: friends, small: friendsSmall, alt: "Four friends smiling under a flowering tree", caption: "Find your people", width: 900, height: 900 },
  cosplay: { src: cosplay, small: cosplaySmall, alt: "Three students dressed as characters, one making a heart with their hands", caption: "Come in character", width: 900, height: 900 },
  lunch: { src: lunch, small: lunchSmall, alt: "Students in LBEF shirts smiling while they serve themselves lunch", caption: "Lunch together", width: 900, height: 1195 },
};
/** Large, two small, then wide. Each page shows a different set. */
const PHOTOS: Record<ProgrammeKey, (keyof typeof LIFE)[]> = {
  ai: ["basketball", "friends", "cosplay", "team"],
  cyber: ["lunch", "cosplay", "friends", "expo"],
  data: ["expo", "lunch", "friends", "basketball"],
};
const TILES = [
  { cls: "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cls: "aspect-square", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "aspect-square", sizes: "(min-width: 768px) 25vw, 50vw" },
  { cls: "col-span-2 aspect-[4/3] md:aspect-[2/1]", sizes: "(min-width: 768px) 50vw, 100vw" },
];

/** Real LBEF photo beside what each programme adds. */
const ADDS_PHOTO = {
  ai: { src: expo, small: expoSmall, alt: "A student explaining a working model to visitors at the Final Year Project Expo", caption: "Final Year Project Expo 2025", width: 900, height: 560 },
  cyber: { src: cabinet, small: cabinetSmall, alt: "A network cabinet at LBEF with rows of patch cables behind a glass door", caption: "Part of the campus network at LBEF", width: 900, height: 600 },
  data: { src: labScreen, small: labScreenSmall, alt: "Workstations and the main screen in LBEF's Intel Unnati AI Lab", caption: "The Intel® Unnati AI Lab at LBEF", width: 900, height: 549 },
};

const ENTRY = ["10+2 or equivalent, in any discipline", "At least 50% in mathematics at SEE (Grade X)", "Satisfactory English, if it is not your first language"];

const PARENT_POINTS = [
  ["A recognised degree", "Awarded by Asia Pacific University of Technology & Innovation (APU), Malaysia, and recognised as a Bachelor's degree by Tribhuvan University."],
  ["Approved in Nepal", "Delivered with formal approval from the Ministry of Education, Nepal."],
  ["Work experience built in", "Every student completes an internship or industrial training of at least 16 weeks."],
  ["Support towards a career", "The Corporate Readiness Programme offers career guidance and access to 50+ industry-relevant certification courses."],
];

const LINK = "font-bold underline underline-offset-4";
const FAQS: { title: string; text: React.ReactNode }[] = [
  { title: "Who can apply?", text: "Students who have completed 10+2 or equivalent in any discipline, with at least 50% in mathematics at SEE (Grade X). If English is not your first language, you also need to show satisfactory English skills." },
  { title: "Who awards the degree, and is it recognised?", text: "Asia Pacific University of Technology & Innovation (APU), Malaysia, awards the degree. It is recognised as a Bachelor's degree by Tribhuvan University. Your specialism is shown on the academic transcript." },
  { title: "How much does it cost?", text: <>Fees are listed by intake in the <Link to="/fee-payment-planners" className={LINK}>fee payment planners</Link>. A counsellor can go through them with you and your parents.</> },
  { title: "Are there scholarships?", text: <>Yes. The <Link to="/gyandeep-scholarship" className={LINK}>Gyandeep Scholarship</Link> is based on your high-school board marks, and the <Link to="/merit-scholarship" className={LINK}>Merit Scholarship</Link> is based on your entrance exam and later results. Both cover tuition fees only, are limited in number, and you can apply for one of them.</> },
  { title: "How do I apply?", text: <>Apply online at <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className={LINK}>apply.lbef.org</a>, or send an enquiry first and a counsellor will guide you. You can also read the full <Link to="/admission-procedure" className={LINK}>admission procedure</Link>.</> },
];

const SOCIALS = [
  [FaInstagram, "Instagram", "https://www.instagram.com/lbefcollege/"],
  [FaFacebook, "Facebook", "https://www.facebook.com/lbefcampus"],
  [FaLinkedin, "LinkedIn", "https://www.linkedin.com/company/lbefcampus/"],
  [FaXTwitter, "X", "https://x.com/LBEF"],
] as const;

const CampaignPage = ({ programme: key }: { programme: ProgrammeKey }) => {
  const programme = PROGRAMMES[key];
  const { theme } = programme;
  const { open } = useEnquiry();
  const Demo = DEMOS[key];
  const extra = ADDS_PHOTO[key];

  // Moving between programmes starts at the top at once, even with smooth scrolling on.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const enquire = (position: string) => {
    track("campaign_enquiry_click", { programme: programme.courseSlug, position });
    open(ENQUIRY_WIDGET);
  };
  const trackApply = (position: string) => track("campaign_apply_click", { programme: programme.courseSlug, position });

  const vars = { "--accent": theme.accent, "--on-accent": theme.onAccent, "--bright": theme.bright } as React.CSSProperties;
  const long = programme.headline.length > 2;

  return (
    <div className="campaign overflow-x-clip bg-[#080B18] text-white" style={vars}>
      <Seo title={programme.seo.title} description={programme.seo.description} url={`${APP_URL}${programme.path}`} image={`${APP_URL}${programme.seo.image}`} />
      <JsonLd data={getCourseSchema(programme.courseSlug)} />

      <button type="button" onClick={() => enquire("announcement")} className={`block w-full bg-[#F5F7FA] px-2 py-2.5 text-center text-[0.8125rem] font-semibold sm:text-sm text-[#080B18] hover:underline ${FOCUS}`}>
        Spring 2027 Admissions: explore your future at LBEF
      </button>
      <CampaignNav onApply={() => trackApply("nav")} />

      <main>
        <section className={`relative flex min-h-[calc(100svh-2.5rem)] items-end lg:items-center ${theme.hero}`}>
          <HeroScene programme={key} colours={theme.particles} />
          <div className={`${WRAP} relative pb-24 pt-[29svh] md:pb-12 lg:pb-16 lg:pt-28`}>
            <h1 className={`font-bold uppercase leading-[0.9] tracking-[-0.04em] ${long ? "text-[clamp(2.1rem,min(11.9vw,15svh),6.9rem)] lg:text-[clamp(3.8rem,min(7vw,14.5svh),6.7rem)]" : "text-[clamp(3.4rem,min(17.5vw,24svh),12rem)] lg:text-[clamp(6rem,min(11.5vw,24svh),11rem)]"}`}>
              {programme.headline.map((line, i) => (
                <span key={line} className="campaign-line block" style={{ "--i": i } as React.CSSProperties}><span>{line}</span></span>
              ))}
            </h1>
            <p className="mt-5 max-w-[30ch] text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{programme.support}</p>
            <p className="mt-3 max-w-[52ch] text-[0.95rem] leading-snug sm:text-base">{programme.degree}, awarded by APU Malaysia and taught in Kathmandu.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
              <MagneticButton onClick={() => enquire("hero")} className={`${BUTTON} uppercase tracking-[-0.01em] ${key === "data" ? "bg-[#00E5FF]" : "bg-[#C8FF45]"} text-[#080B18]`}>{programme.cta}</MagneticButton>
              <button type="button" onClick={() => enquire("hero-details")} className={TEXT_LINK}>Get programme details</button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className={WRAP}>
            <h2 className={H2}>What could you build?</h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-[#BCC9DD]">Pick an idea. See what goes in, what comes out, and where you'd learn to make it.</p>
            <Projects items={programme.projects} />
          </div>
        </section>

        <section aria-labelledby="try-title" className="bg-[#111B3A] py-20 md:py-32">
          <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20`}>
            <div>
              <h2 id="try-title" className={H2}>{programme.demo.title}</h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[#BCC9DD]">{programme.demo.text}</p>
            </div>
            <Demo />
          </div>
        </section>

        <section id="study" className="scroll-mt-18 bg-[#F5F7FA] py-20 text-[#080B18] md:py-32">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
              <h2 className={H2}>{programme.why.title}</h2>
              <p className="max-w-[56ch] text-lg leading-relaxed text-[#3b4660]">{programme.why.text}</p>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4">
              {FACTS.map(([term, detail]) => (
                <div key={term}>
                  <dt className="campaign-display text-2xl font-bold tracking-[-0.03em] sm:text-4xl">{term}</dt>
                  <dd className="mt-1 text-[#4a5570]">{detail}</dd>
                </div>
              ))}
            </dl>
            <Years programme={programme} />
            <p className="mt-8 text-[#4a5570]">These are some of the modules. <Link to={`/${programme.courseSlug}`} className={`${LINK} text-[#080B18]`}>See the full course structure</Link></p>
            <div className="mt-14 grid gap-7 rounded-3xl bg-white p-6 sm:p-9 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-12 lg:p-12">
              <h3 className="campaign-display text-3xl font-bold leading-none tracking-[-0.04em] sm:text-4xl">Can you apply?</h3>
              <ul className="space-y-3 text-lg font-semibold leading-snug">
                {ENTRY.map((rule) => <li key={rule} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} />{rule}</li>)}
              </ul>
              <button type="button" onClick={() => enquire("eligibility")} className={`${BUTTON} bg-[#080B18] text-white hover:bg-[#1f2745]`}>Ask if you qualify</button>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-[#080B18] md:py-32">
          <div className={WRAP}>
            <h2 className={H2}>Why study it at LBEF?</h2>
            <p className="mb-12 mt-5 max-w-[52ch] text-lg leading-relaxed text-[#3b4660]">Every student in all three programmes gets these.</p>
            <Posters programme={programme} onEnquire={enquire} />
            <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-2 lg:items-center lg:gap-16">
              <figure>
                <Photo src={extra.src} small={extra.small} alt={extra.alt} width={extra.width} height={extra.height} sizes="(min-width: 1024px) 45vw, 90vw" className="w-full rounded-2xl" />
                <figcaption className="mt-3 text-[#4a5570]">{extra.caption}</figcaption>
              </figure>
              <div>
                <h3 className="campaign-display text-balance text-3xl font-bold leading-none tracking-[-0.04em] sm:text-5xl">{programme.adds.title}</h3>
                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[#3b4660]">{programme.adds.text}</p>
                <ul className="mt-6 space-y-3 text-lg font-semibold leading-snug">
                  {programme.adds.points.map((point) => <li key={point} className="border-l-4 border-(--accent) pl-4">{point}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-(--accent) py-20 text-(--on-accent) md:py-32">
          <div className={WRAP}>
            <h2 className={H2}>Where it could take you</h2>
            <CareerMap routes={programme.careers} />
            <p className="mt-12 max-w-[56ch] leading-relaxed">These are roles graduates can work towards. What you get will depend on your skills, experience and the job market.</p>
          </div>
        </section>

        <section className="bg-[#F5F7FA] py-20 text-[#080B18] md:py-32">
          <div className={WRAP}>
            <h2 className={`${H2} max-w-[15ch]`}>There's life outside the lab</h2>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {PHOTOS[key].map((name, i) => {
                const { caption, ...photo } = LIFE[name];
                return (
                  <figure key={name} className={`relative overflow-hidden rounded-2xl ${TILES[i].cls}`}>
                    <Photo {...photo} sizes={TILES[i].sizes} className="campaign-drift absolute inset-0 h-full w-full object-cover" />
                    <figcaption className="absolute bottom-3 left-3 rounded-lg bg-[#080B18] px-3 py-1.5 text-sm font-semibold text-white">{caption}</figcaption>
                  </figure>
                );
              })}
            </div>
            <Link to="/media/photo-gallery" className={`${TEXT_LINK} mt-12 inline-block`}>See more campus photos</Link>
          </div>
        </section>

        <section className="bg-white py-20 text-[#080B18] md:py-32">
          <div className={WRAP}>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div>
                <h2 className={H2}>For parents</h2>
                <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-[#3b4660]">LBEF has been teaching IT in Kathmandu since 1998. Here is what stands behind this degree.</p>
                <div className="mt-9 flex items-center gap-8 sm:gap-12">
                  <img src={lbef} alt="LBEF College, since 1998" width="360" height="165" loading="lazy" className="w-36 sm:w-44" />
                  <img src={apu} alt="Asia Pacific University of Technology & Innovation" width="280" height="240" loading="lazy" className="w-24 sm:w-28" />
                </div>
                <button type="button" onClick={() => enquire("parents")} className={`${BUTTON} mt-10 bg-[#080B18] text-white hover:bg-[#1f2745]`}>Talk to an admission counsellor</button>
              </div>
              <figure>
                <Photo src={family} small={familySmall} alt="An LBEF graduate in cap and gown standing with their family" width={900} height={676} sizes="(min-width: 1024px) 45vw, 90vw" className="w-full rounded-2xl" />
                <figcaption className="mt-3 text-[#4a5570]">LBEF graduation, 2026</figcaption>
              </figure>
            </div>
            <dl className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {PARENT_POINTS.map(([term, detail]) => (
                <div key={term} className="border-t-4 border-[#080B18] pt-5">
                  <dt className="campaign-display text-xl font-bold leading-tight tracking-[-0.02em]">{term}</dt>
                  <dd className="mt-2 leading-relaxed text-[#4a5570]">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#F5F7FA] py-20 text-[#080B18] md:py-32">
          <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
            <h2 className={H2}>Good questions</h2>
            <div className="border-b border-[#b4bdcf]">
              {[...FAQS, programme.faq].map(({ title, text }) => (
                <details key={title} className="group border-t border-[#b4bdcf]">
                  <summary className={`flex list-none items-center justify-between gap-4 py-5 text-lg font-bold sm:text-xl [&::-webkit-details-marker]:hidden ${FOCUS}`}>
                    {title}
                    <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="max-w-[64ch] pb-6 leading-relaxed text-[#3b4660]">{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="programmes-title" className="bg-[#080B18] pt-20 md:pt-28">
          <h2 id="programmes-title" className={`${H2} ${WRAP}`}>Three ways in</h2>
          <ul className="mt-12 grid md:grid-cols-3">
            {Object.values(PROGRAMMES).map((p) => (
              <li key={p.key}>
                <Link to={p.path} aria-current={p.key === key ? "page" : undefined} style={{ "--c": p.theme.accent, "--t": p.theme.onAccent } as React.CSSProperties}
                  className="group flex h-full min-h-40 flex-col justify-between gap-8 border-t-8 border-(--c) bg-[#111731] p-6 transition-colors hover:bg-(--c) hover:text-(--t) focus:outline-none focus-visible:bg-(--c) focus-visible:text-(--t) sm:p-8 md:min-h-80">
                  <span className="text-[clamp(1.9rem,3.3vw,3rem)] campaign-display font-bold leading-none tracking-[-0.045em]">{p.shortName}</span>
                  <span className="leading-relaxed">{p.key === key ? "You are here" : p.promise}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={`relative flex min-h-[44rem] items-end overflow-hidden ${theme.hero}`}>
          <HeroScene programme={key} colours={theme.particles} fromEnd />
          <div className={`${WRAP} relative pb-20 pt-80 md:pb-24 lg:pt-24`}>
            <h2 className="max-w-[11ch] text-[clamp(2.7rem,min(12vw,7rem),7rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] lg:text-[clamp(4rem,6.6vw,6.6rem)]">Your future doesn't build itself.</h2>
            <p className="mt-6 text-balance text-xl font-bold sm:text-2xl">Take the first step towards building it.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackApply("closing")} className={`${BUTTON} ${key === "data" ? "bg-[#00E5FF]" : "bg-[#C8FF45]"} text-[#080B18]`}>Apply now</a>
              <button type="button" onClick={() => enquire("closing")} className={TEXT_LINK}>Talk to an admission counsellor</button>
              <Link to="/admission-procedure" className={TEXT_LINK}>Explore admissions</Link>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 text-lg"><Phone aria-hidden="true" className="h-5 w-5" /> Prefer to talk? <a href={PHONE.href} className={TEXT_LINK}>{PHONE.label}</a></p>
          </div>
        </section>
      </main>

      <footer className="bg-[#080B18] pb-28 pt-16 md:pb-12">
        <div className={WRAP}>
          <p className="text-[clamp(2rem,8.6vw,7.4rem)] campaign-display font-bold leading-none tracking-[-0.04em]">#BuildAIatLBEF</p>
          <div className="mt-12 grid gap-10 text-[#BCC9DD] sm:grid-cols-2 lg:grid-cols-3">
            <address className="not-italic leading-loose">
              <p className="font-bold text-white">LBEF College</p>
              <a href="https://maps.app.goo.gl/oU9yCBRxj3FCVCof6" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">Maitidevi, Kathmandu</a><br />
              <a href="mailto:study@lbef.edu.np" className="underline underline-offset-4 hover:text-white">study@lbef.edu.np</a><br />
              <a href="tel:+97714544356" className="underline underline-offset-4 hover:text-white">01-4544356</a>
            </address>
            <nav aria-label="Footer">
              <ul className="leading-loose">
                {[["/about", "About LBEF"], ["/courses", "All programmes"], ["/intel-unnati-ai-lab", "Intel® Unnati AI Lab"], ["/scholarship", "Scholarships"], ["/admission-procedure", "Admission procedure"]].map(([to, label]) => (
                  <li key={to}><Link to={to} className="underline-offset-4 hover:text-white hover:underline">{label}</Link></li>
                ))}
              </ul>
            </nav>
            <ul className="flex gap-3">
              {SOCIALS.map(([Icon, name, href]) => (
                <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`LBEF on ${name}`} className={`flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-xl text-white transition-colors hover:bg-(--accent) hover:text-(--on-accent) ${FOCUS}`}><Icon aria-hidden="true" /></a></li>
              ))}
            </ul>
          </div>
          <p className="mt-12 text-sm text-[#93a0b8]">© {new Date().getFullYear()} LBEF College</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/15 bg-[#080B18]/90 p-3 backdrop-blur-lg md:hidden">
        <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackApply("mobile-bar")} className={`${BUTTON} !min-h-12 flex-1 bg-(--accent) !px-3 text-(--on-accent)`}>Apply now</a>
        <button type="button" onClick={() => enquire("mobile-bar")} className={`${BUTTON} !min-h-12 flex-1 border border-white/40 !px-3`}>Enquire</button>
      </div>
    </div>
  );
};

export default CampaignPage;
