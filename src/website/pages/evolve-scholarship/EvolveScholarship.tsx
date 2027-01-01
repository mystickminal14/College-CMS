import { useEffect, useLayoutEffect, useState } from 'react';
import { BadgeCheck, CalendarCheck, Check, GraduationCap, Mail, Phone, Wallet, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import lab from '../../../assets/campaign/ai-lab.webp';
import labSmall from '../../../assets/campaign/ai-lab-480.webp';
import labScreen from '../../../assets/campaign/ai-lab-screen.webp';
import labScreenSmall from '../../../assets/campaign/ai-lab-screen-480.webp';
import expo from '../../../assets/niti2027/fyp-expo-2026.webp';
import expoSmall from '../../../assets/niti2027/fyp-expo-2026-480.webp';
import family from '../../../assets/campaign/family.webp';
import familySmall from '../../../assets/campaign/family-480.webp';
import graduates from '../../../assets/campaign/graduates.webp';
import graduatesSmall from '../../../assets/campaign/graduates-480.webp';
import classroom from '../../../assets/infrastructure/classroom-04.webp';
import edusanjalLogo from '../../../assets/evolve-scholarship/edusanjal.svg';
import hero800 from '../../../assets/evolve-scholarship/hero-800.webp';
import hero1400 from '../../../assets/evolve-scholarship/hero-1400.webp';
import hero2000 from '../../../assets/evolve-scholarship/hero-2000.webp';
import lbefLogo from '../../../assets/evolve-scholarship/lbef.webp';
import { APP_URL } from '../../../constants';
import Seo from '../../../context/seo';
import JsonLd from '../../seo/JsonLd';
import { DEADLINE, EDUSANJAL_APPLY_URL, EMAIL, FAQS, GLANCE, PHONES, SECTIONS, STEPS, TERMS } from './data';
import { ANCHOR, FOCUS, GHOST, OUTLINE, RED, WHITE, WRAP } from './styles';
import { Accordion, ApplyLink, Butterfly, Heading, Section, Traces } from './ui';
import './evolve-scholarship.css';

const FACTS: [string, string][] = [
	['Programme', 'BSc (Hons) IT'],
	['Apply for', 'Spring Intake 2027'],
	['Application fee', 'Free to Apply'],
	['Last date to apply', '14 January 2027'],
];

const REASONS = [
	{
		title: 'First IT College of Nepal',
		text: 'More than 27 years of experience in IT education.',
		src: family,
		small: familySmall,
		alt: 'An LBEF graduate in cap and gown with his family in front of the college backdrop',
	},
	{
		title: 'International Degree',
		text: 'A degree awarded by Asia Pacific University of Technology and Innovation (APU), Malaysia.',
		src: graduates,
		small: graduatesSmall,
		alt: 'Two LBEF graduates smiling in caps and gowns',
	},
	{
		title: 'Internship Assured',
		text: 'Industry-focused curriculum and career support.',
		src: expo,
		small: expoSmall,
		alt: 'A student demonstrating an electronics project to two visitors at the LBEF Final Year Project Expo 2026',
	},
	{
		title: 'Intel® Unnati Multidisciplinary AI Lab',
		text: 'Hands-on learning in machine learning, deep learning and computer vision.',
		src: labScreen,
		small: labScreenSmall,
		alt: 'Workstations and the main screen in the Intel Unnati AI Lab at LBEF',
	},
	{
		title: 'Central Kathmandu Campus',
		text: 'Classrooms, laboratories, libraries and recreation facilities in one campus.',
		src: classroom,
		alt: 'A classroom at LBEF with wooden desks and a large display',
	},
];

const faqSchema = {
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: FAQS.map(({ title, text }) => ({ '@type': 'Question', name: title, acceptedAnswer: { '@type': 'Answer', text } })),
};

const EvolveScholarship = () => {
	const { hash } = useLocation();
	const [now, setNow] = useState(() => Date.now());
	const closed = now > DEADLINE;

	// Keeps the countdown right while the page is open.
	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), 30_000);
		return () => clearInterval(timer);
	}, []);

	// Smooth scrolling for the section links, on this page only.
	useLayoutEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const root = document.documentElement;
		root.style.scrollBehavior = 'smooth';
		return () => {
			root.style.scrollBehavior = '';
		};
	}, []);

	// The page loads after the browser has tried to jump to a #section link, so jump again here.
	useEffect(() => {
		if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
	}, [hash]);

	const minutes = Math.floor((DEADLINE - now) / 60_000);
	const countdown: [number, string][] = [
		[Math.floor(minutes / 1440), 'days'],
		[Math.floor(minutes / 60) % 24, 'hours'],
		[minutes % 60, 'minutes'],
	];

	return (
		<>
			<Seo
				title="Evolve Scholarship 2027 for BSc (Hons) IT | LBEF College"
				description="Apply free for 3 full scholarships in BSc (Hons) IT at LBEF College, Nepal. Each scholarship is worth NPR 7,90,000. Spring Intake, March 2027. In partnership with Edusanjal."
				keywords="Evolve Scholarship 2027, BSc IT scholarship Nepal, full scholarship Kathmandu, LBEF scholarship, Edusanjal scholarship, scholarship after +2"
				url={`${APP_URL}/evolve-scholarship-2027`}
				image={`${APP_URL}/og/evolve-scholarship-2027.jpg`}
			/>
			<JsonLd data={faqSchema} />

			<div className="bg-white text-slate-700">
				{/* hero */}
				<section className="relative overflow-hidden">
					<Traces className="-right-40 -top-10 hidden w-[56rem] max-w-none text-[#B7D8F2] lg:block" />
					<div className={`${WRAP} relative grid gap-10 py-8 sm:py-12 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-12 lg:py-14`}>
						<div>
							<p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-600">In partnership with Edusanjal</p>
							<h1 className="mt-2 font-black uppercase leading-[0.95] tracking-[-0.035em] text-[#1B5FAA]">
								<span className="block text-[clamp(3.6rem,18.5vw,6.5rem)] lg:text-[clamp(4.6rem,7.6vw,6.75rem)]">Evolve</span>
								<span className="block text-[clamp(1.75rem,8.5vw,3rem)] lg:text-[clamp(2.1rem,3.5vw,3.1rem)]">
									Scholarship <span className="text-[#E31B23]">2027</span>
								</span>
							</h1>
							<p className="mt-5 flex items-center gap-4 text-[#171717] sm:gap-5">
								<span className="flex items-center gap-2.5 border-r border-slate-300 pr-4 sm:pr-5">
									<span className="text-6xl font-black leading-none text-[#1B5FAA]">3</span>
									<span className="font-bold leading-tight">
										Full <br />Scholarships
									</span>
								</span>
								<span className="leading-tight">
									<span className="block whitespace-nowrap text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">NPR 7,90,000</span>
									<span className="font-bold">Each</span>
								</span>
							</p>
							<div className="mt-6 flex flex-wrap gap-3">
								<ApplyLink closed={closed} position="hero" />
								<a href="#highlights" className={OUTLINE}>
									Explore Scholarship
								</a>
							</div>
							<p className="mt-6 max-w-[46ch] text-balance text-lg font-semibold leading-snug text-[#171717]">
								Three students. Three full scholarships. One opportunity to evolve.
							</p>
							<p className="mt-2 max-w-[52ch] leading-relaxed">
								Study BSc (Hons) IT at LBEF College with three full scholarships worth NPR 7,90,000 each.
							</p>
						</div>
						<ApplyLink closed={closed} position="artwork" className={`block overflow-hidden rounded-2xl shadow-[0_18px_50px_-18px_rgba(27,95,170,0.45)] ring-1 ring-[#CFDEF1] ${FOCUS}`}>
							<img
								src={hero1400}
								srcSet={`${hero800} 800w, ${hero1400} 1400w, ${hero2000} 2000w`}
								sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
								alt="Evolve Scholarship 2027 by LBEF College with Edusanjal: 3 full scholarships worth NPR 7,90,000 each. University registration and examination fees are not covered."
								width={2400}
								height={1200}
								fetchPriority="high"
								className="h-auto w-full"
							/>
						</ApplyLink>
					</div>
					<div className="relative border-t-[6px] border-[#E31B23] bg-[#EEF4FC]">
						<dl className={`${WRAP} grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:grid-cols-4`}>
							{FACTS.map(([label, value]) => (
								<div key={label}>
									<dt className="text-sm">{label}</dt>
									<dd className="text-lg font-bold leading-snug tracking-[-0.01em] text-[#1B5FAA] sm:text-xl">{value}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				{/* section links; stays under the website header where its menu fits on one row */}
				<nav aria-label="Scholarship sections" className="z-40 border-b border-slate-200 bg-white xl:sticky xl:top-[7rem]">
					<div className={`${WRAP} flex items-center justify-between gap-6`}>
						<ul className="flex gap-1 overflow-x-auto py-1.5 [scrollbar-width:none] xl:-ml-3.5">
							{SECTIONS.map(([id, label]) => (
								<li key={id} className="shrink-0">
									<a
										href={`#${id}`}
										className="block rounded-lg px-3.5 py-2.5 text-[0.95rem] font-medium hover:bg-[#EEF4FC] hover:text-[#1B5FAA] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B5FAA]"
									>
										{label}
									</a>
								</li>
							))}
						</ul>
						<ApplyLink
							closed={closed}
							position="section-nav"
							className={`hidden shrink-0 rounded-full bg-[#E31B23] px-5 py-2 text-[0.95rem] font-semibold text-white hover:bg-[#BD141B] xl:block ${FOCUS}`}
						>
							{closed ? 'Ask about admission' : 'Apply Free Now'}
						</ApplyLink>
					</div>
				</nav>

				<Section id="highlights">
					<Heading mark="to Evolve">Your Opportunity</Heading>
					<ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
						<li className="relative overflow-hidden rounded-2xl bg-[#1B5FAA] p-7 text-white lg:col-span-3 lg:p-9">
							<Butterfly className="absolute -right-5 -top-3 w-36 sm:w-40 lg:right-4 lg:top-4 lg:w-48" />
							<p className="text-8xl font-black leading-none lg:text-9xl" aria-hidden="true">3</p>
							<h3 className="mt-5 text-2xl font-bold tracking-[-0.015em]">3 Full Scholarships</h3>
							<p className="mt-1.5 text-lg leading-relaxed text-[#DCE9F8]">Only three students will receive the scholarship.</p>
						</li>
						<li className="flex flex-col justify-end rounded-2xl bg-[#EEF4FC] p-7 lg:col-span-3 lg:p-9">
							<p className="whitespace-nowrap text-[2.6rem] font-black leading-none tracking-[-0.01em] text-[#E31B23] sm:text-5xl lg:text-7xl" aria-hidden="true">7,90,000</p>
							<h3 className="mt-5 text-2xl font-bold tracking-[-0.015em] text-[#171717]">Worth NPR 7,90,000 Each</h3>
							<p className="mt-1.5 text-lg leading-relaxed">Each scholarship is worth NPR 7,90,000.</p>
						</li>
						{[
							{ icon: CalendarCheck, title: 'Complete Course Coverage', text: 'Valid for the complete three-year programme, subject to award letter conditions.' },
							{ icon: Wallet, title: 'Admission and College Fees Covered', text: 'Covers admission and college fees throughout the programme.' },
							{ icon: BadgeCheck, title: 'Free Application', text: 'No application fee is charged.' },
						].map(({ icon: Icon, title, text }) => (
							<li key={title} className="rounded-2xl p-7 ring-1 ring-inset ring-[#CFDEF1] last:sm:col-span-2 lg:col-span-2">
								<Icon className="h-8 w-8 text-[#1B5FAA]" strokeWidth={1.75} aria-hidden="true" />
								<h3 className="mt-4 text-xl font-semibold leading-snug text-[#171717]">{title}</h3>
								<p className="mt-1.5 leading-relaxed">{text}</p>
							</li>
						))}
					</ul>
				</Section>

				{/* about: one butterfly for each scholarship */}
				<section id="about" className={`${ANCHOR} relative overflow-hidden bg-[#1B5FAA] py-16 text-white lg:py-24`}>
					<Traces className="-right-24 top-0 hidden w-[44rem] max-w-none text-white/20 lg:block" />
					<div className={`${WRAP} relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16`}>
						<div>
							<h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">Evolve With LBEF</h2>
							<div className="mt-6 max-w-[58ch] space-y-4 text-lg leading-relaxed text-[#DCE9F8]">
								<p>The Evolve Scholarship gives three students the opportunity to study BSc (Hons) IT at the first IT college of Nepal.</p>
								<p>Offered by LBEF College in partnership with Edusanjal, the scholarship supports students joining the Spring Intake 2027.</p>
								<p>Each scholarship is valid for the complete course, subject to the conditions stated in the scholarship award letter.</p>
							</div>
						</div>
						<div>
							<div className="flex items-end justify-between gap-2" aria-hidden="true">
								{['w-[30%] pb-10 sm:pb-16', 'w-[36%]', 'w-[30%] pb-16 sm:pb-24'].map((size, i) => (
									<div key={size} className={`evolve-seat ${size}`} style={{ '--from': `${(i - 1) * 70}px` } as React.CSSProperties}>
										<Butterfly className="h-auto w-full" />
									</div>
								))}
							</div>
							<p className="mt-6 border-t border-white/35 pt-5 text-2xl font-bold tracking-[-0.015em] sm:text-3xl">Only three scholarships are available.</p>
						</div>
					</div>
				</section>

				<Section id="coverage">
					<Heading mark="Cover?">What Does the Scholarship</Heading>
					<div className="mt-10 grid gap-5 md:grid-cols-2">
						{[
							{ title: 'Covered', items: ['Admission fees', 'College fees for the complete three-year course'], icon: Check, colour: 'text-[#1B5FAA]', box: 'bg-[#EEF4FC] border-[#1B5FAA]' },
							{ title: 'Not Covered', items: ['University registration fees', 'University examination fees'], icon: X, colour: 'text-[#C9141B]', box: 'bg-[#FDF1F1] border-[#E31B23]' },
						].map(({ title, items, icon: Icon, colour, box }) => (
							<div key={title} className={`rounded-b-2xl border-t-[5px] p-7 sm:p-9 ${box}`}>
								<h3 className={`text-2xl font-bold tracking-[-0.015em] ${colour}`}>{title}</h3>
								<ul className="mt-5 space-y-4">
									{items.map((item) => (
										<li key={item} className="flex gap-3.5 text-xl font-medium leading-snug text-[#171717]">
											<Icon className={`mt-0.5 h-6 w-6 shrink-0 ${colour}`} strokeWidth={2.75} aria-hidden="true" />
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
					<p className="mt-6 max-w-[75ch] text-lg leading-relaxed">
						<strong className="text-[#171717]">Important:</strong> The scholarship covers admission and college fees, not every possible university-related expense.
					</p>
				</Section>

				<Section id="dates" tint>
					<Heading mark="Starts Here">Your Scholarship Journey</Heading>
					<ol className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.7fr_1fr] lg:items-center lg:gap-0">
						<li className="rounded-2xl bg-white p-7 lg:rounded-r-none lg:py-10">
							<h3 className="text-lg font-semibold">Registration Opens</h3>
							<p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#1B5FAA]">
								<time dateTime="2027-01-01">1 January 2027</time>
							</p>
						</li>
						<li className="rounded-2xl bg-[#E31B23] p-7 text-white sm:p-9">
							<h3 className="text-lg font-semibold">Last Date to Apply</h3>
							<p className="mt-1 text-4xl font-black leading-none tracking-[-0.03em] sm:text-5xl">
								<time dateTime="2027-01-14">14 January 2027</time>
							</p>
							{closed ? (
								<p className="mt-6 text-lg font-semibold">Applications are now closed.</p>
							) : (
								<div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
									{/* hidden from screen readers and from the saved page text: the date above says it */}
									<div className="flex gap-6" aria-hidden="true">
										{countdown.map(([value, unit]) => (
											<span key={unit}>
												<span className="block text-3xl font-bold leading-none tabular-nums">{value}</span>
												{unit}
											</span>
										))}
									</div>
									<ApplyLink closed={closed} position="dates" className={`${WHITE} text-[#C9141B]! focus-visible:ring-offset-[#E31B23]`} />
								</div>
							)}
						</li>
						<li className="rounded-2xl bg-white p-7 lg:rounded-l-none lg:py-10 lg:pl-9">
							<h3 className="text-lg font-semibold">Scholarship Exam</h3>
							<p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#1B5FAA]">
								<time dateTime="2027-01-20">20 January 2027</time>
							</p>
						</li>
					</ol>

					<h2 className="mt-20 text-2xl font-bold tracking-[-0.015em] text-[#171717] md:text-3xl">Scholarship at a Glance</h2>
					<dl className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-[#CFDEF1] ring-1 ring-[#CFDEF1] sm:grid-cols-2">
						{GLANCE.map(([label, value]) => (
							<div key={label} className="bg-white px-6 py-5 sm:px-8">
								<dt>{label}</dt>
								<dd className="mt-0.5 text-xl font-bold leading-snug tracking-[-0.01em] text-[#1B5FAA]">{value}</dd>
							</div>
						))}
					</dl>
				</Section>

				<Section id="programme">
					<div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
						<div>
							<Heading mark="Information Technology">Build Your Future in</Heading>
							<h3 className="mt-7 text-xl font-bold text-[#171717]">BSc (Hons) in Information Technology</h3>
							<div className="mt-3 max-w-[60ch] space-y-4 text-lg leading-relaxed">
								<p>
									This is a full-time, campus-based degree of three years and 123 credits, taught at LBEF in Kathmandu and awarded by
									Asia Pacific University of Technology and Innovation (APU), Malaysia.
								</p>
								<p>The programme combines IT theory with practical skills to prepare students for a fast-changing technology industry.</p>
							</div>
						</div>
						<figure>
							<img
								src={lab}
								srcSet={`${labSmall} 480w, ${lab} 900w`}
								sizes="(min-width: 1024px) 50vw, 100vw"
								alt="Rows of computer workstations in the AI lab at LBEF"
								width={900}
								height={567}
								loading="lazy"
								className="h-auto w-full rounded-2xl"
							/>
							<figcaption className="mt-2 text-sm">The Intel® Unnati AI Lab at LBEF</figcaption>
						</figure>
					</div>
					<ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
						{[
							['3', '3-Year Degree', 'Full-time and campus-based'],
							['123', '123 Academic Credits', 'IT theory with practical skills'],
							['APU', 'Internationally Awarded Degree by APU', 'Asia Pacific University, Malaysia'],
						].map(([figure, title, note]) => (
							<li key={title} className="rounded-2xl bg-[#EEF4FC] p-7">
								<p className="text-5xl font-black leading-none tracking-[-0.04em] text-[#1B5FAA]" aria-hidden="true">{figure}</p>
								<h3 className="mt-4 text-xl font-semibold leading-snug text-[#171717]">{title}</h3>
								<p className="mt-1">{note}</p>
							</li>
						))}
					</ul>
				</Section>

				<Section id="eligibility" tint className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
					<div>
						<Heading mark="for You?">Is This Scholarship</Heading>
						<p className="mt-7 text-lg font-semibold text-[#171717]">Applicants must:</p>
						<ul className="mt-4 space-y-3">
							{['Have completed 10+2 or equivalent.', 'Be joining BSc (Hons) IT at LBEF College for the Spring Intake 2027.'].map((rule) => (
								<li key={rule} className="flex gap-4 rounded-xl bg-white p-5 text-lg font-medium leading-snug text-[#171717]">
									<Check className="h-6 w-6 shrink-0 text-[#1B5FAA]" strokeWidth={2.75} aria-hidden="true" />
									{rule}
								</li>
							))}
						</ul>
					</div>
					<div>
						<div className="evolve-seat w-32">
							<Butterfly className="h-auto w-full" />
						</div>
						<p className="mt-5 max-w-[16ch] text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#1B5FAA] md:text-4xl">
							Completed +2? Your next opportunity could be here.
						</p>
						<div className="mt-7">
							<ApplyLink closed={closed} position="eligibility" />
						</div>
					</div>
				</Section>

				<Section id="apply">
					<Heading mark="Your Opportunity">Three Simple Steps to</Heading>
					<ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
						{STEPS.map(({ title, text }, i) => (
							<li key={title} className="rounded-2xl p-7 ring-1 ring-inset ring-[#CFDEF1]">
								<p className="text-sm font-semibold text-[#E31B23]">
									Step <span className="mt-1 block text-5xl font-black leading-none tracking-[-0.04em]">0{i + 1}</span>
								</p>
								<h3 className="mt-5 text-xl font-semibold leading-snug text-[#171717]">{title}</h3>
								<p className="mt-2 leading-relaxed">{text}</p>
							</li>
						))}
					</ol>
					<div className="mt-5 flex flex-col gap-6 rounded-2xl bg-[#1B5FAA] p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
						{closed ? (
							<>
								<p className="max-w-[46ch] text-xl font-semibold leading-snug">
									Scholarship applications closed on 14 January 2027. You can still apply for admission in the usual way.
								</p>
								<ApplyLink closed={closed} position="steps" className={`${WHITE} shrink-0`} />
							</>
						) : EDUSANJAL_APPLY_URL ? (
							<>
								<p className="max-w-[40ch] text-xl font-semibold leading-snug">Apply by 14 January 2027. It is completely free.</p>
								<ApplyLink closed={closed} position="steps" className={`${RED} shrink-0 px-10 py-5 text-xl uppercase focus-visible:ring-white focus-visible:ring-offset-[#1B5FAA]`} />
							</>
						) : (
							<>
								<div>
									<p className="text-xl font-semibold leading-snug">The Edusanjal application link will be added here.</p>
									<p className="mt-1.5 max-w-[56ch] leading-relaxed text-[#DCE9F8]">
										The last date to apply is 14 January 2027. Until the link is here, call or email LBEF and we will help you.
									</p>
								</div>
								<div className="flex shrink-0 flex-wrap gap-3">
									<a href={PHONES[0].href} className={WHITE}>
										<Phone className="h-4 w-4" aria-hidden="true" /> Call {PHONES[0].label}
									</a>
									<a href={`mailto:${EMAIL}?subject=Evolve%20Scholarship%202027`} className={GHOST}>
										<Mail className="h-4 w-4" aria-hidden="true" /> Email LBEF
									</a>
								</div>
							</>
						)}
					</div>
				</Section>

				<Section id="why-lbef" tint>
					<Heading mark="with LBEF">Evolve Your Future</Heading>
					<ul className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
						{REASONS.map(({ title, text, src, small, alt }, i) => (
							<li key={title} className={i < 2 ? 'lg:col-span-3' : `lg:col-span-2 ${i === 4 ? 'sm:col-span-2' : ''}`}>
								{/* the slight zoom hides a white line at the edge of some photos */}
								<div className={`overflow-hidden rounded-2xl ${i < 2 ? 'aspect-[3/2]' : i === 4 ? 'aspect-[16/10] sm:aspect-[16/7] lg:aspect-[16/10]' : 'aspect-[16/10]'}`}>
									<img
										src={src}
										srcSet={small && `${small} 480w, ${src} 900w`}
										sizes={i < 2 ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
										alt={alt}
										loading="lazy"
										className={`h-full w-full origin-top-left scale-[1.02] object-cover ${i < 2 ? 'object-top' : ''}`}
									/>
								</div>
								<h3 className="mt-4 text-xl font-semibold leading-snug text-[#171717]">{title}</h3>
								<p className="mt-1 max-w-[52ch] leading-relaxed">{text}</p>
							</li>
						))}
					</ul>
				</Section>

				<Section id="partnership">
					<Heading mark="Your Future">A Partnership for</Heading>
					<ul className="mt-10 grid divide-y divide-[#CFDEF1] border-y border-[#CFDEF1] md:grid-cols-2 md:divide-x md:divide-y-0">
						{[
							{ name: 'LBEF College', text: 'The First IT College of Nepal.', logo: lbefLogo, width: 640, height: 293, size: 'h-28' },
							{ name: 'Edusanjal', text: 'Scholarship application and student counselling partner.', logo: edusanjalLogo, width: 536, height: 83, size: 'h-11 sm:h-12' },
						].map(({ name, text, logo, width, height, size }) => (
							<li key={name} className="px-4 py-10 text-center sm:px-8 lg:py-14">
								<div className="flex h-28 items-center justify-center">
									<img src={logo} alt={`${name} logo`} width={width} height={height} loading="lazy" className={`w-auto ${size}`} />
								</div>
								<h3 className="mt-7 text-xl font-semibold text-[#171717]">{name}</h3>
								<p className="mt-1">{text}</p>
							</li>
						))}
					</ul>
				</Section>

				<Section id="terms" tint className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
					<div>
						<Heading mark="Conditions">Scholarship Terms and</Heading>
						<p className="mt-5 max-w-[42ch] text-lg leading-relaxed">Please read all seven terms before you apply.</p>
					</div>
					<Accordion items={TERMS} open numbered />
				</Section>

				<Section id="faq" className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
					<Heading mark="Questions">Frequently Asked</Heading>
					<Accordion items={FAQS} />
				</Section>

				{/* last call */}
				<section className="relative overflow-hidden bg-[#1B5FAA] text-white">
					<Traces className="-right-24 top-0 hidden w-[44rem] max-w-none text-white/20 lg:block" />
					<div className={`${WRAP} relative grid gap-10 py-16 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:py-24`}>
						<div>
							<h2 className="text-5xl font-black leading-none tracking-[-0.04em] sm:text-6xl lg:text-7xl">Ready to Evolve?</h2>
							<p className="mt-6 text-2xl font-semibold leading-snug">Three seats. One application. No application fee.</p>
							<p className="mt-2 text-lg text-[#DCE9F8]">Your future in Information Technology starts here.</p>
							<ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-lg font-semibold">
								{['3 Full Scholarships', 'NPR 7,90,000 Each', 'Spring Intake 2027'].map((fact) => (
									<li key={fact} className="flex items-center gap-2">
										<GraduationCap className="h-5 w-5 text-[#8CD3F5]" aria-hidden="true" /> {fact}
									</li>
								))}
							</ul>
							<div className="mt-9 flex flex-wrap gap-3">
								<ApplyLink closed={closed} position="final" className={`${RED} uppercase focus-visible:ring-white focus-visible:ring-offset-[#1B5FAA]`} />
								<a href="#contact" className={`${GHOST} uppercase`}>
									Contact LBEF
								</a>
							</div>
						</div>
						<div className="evolve-seat hidden lg:block">
							<Butterfly className="mx-auto h-auto w-64" />
						</div>
					</div>
				</section>

				<Section id="contact">
					<div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
						<Heading mark="Information?">Need More</Heading>
						<dl className="grid gap-8 sm:grid-cols-2">
							<div>
								<dt className="flex items-center gap-2">
									<Mail className="h-5 w-5 text-[#E31B23]" aria-hidden="true" /> Email
								</dt>
								<dd className="mt-2">
									<a href={`mailto:${EMAIL}`} className={`rounded text-xl font-bold text-[#1B5FAA] underline-offset-4 hover:underline ${FOCUS}`}>
										{EMAIL}
									</a>
								</dd>
							</div>
							<div>
								<dt className="flex items-center gap-2">
									<Phone className="h-5 w-5 text-[#E31B23]" aria-hidden="true" /> Phone
								</dt>
								{PHONES.map(({ label, href }) => (
									<dd key={href}>
										<a href={href} className={`inline-block rounded py-1.5 text-xl font-bold tabular-nums text-[#1B5FAA] underline-offset-4 hover:underline ${FOCUS}`}>
											{label}
										</a>
									</dd>
								))}
							</div>
						</dl>
					</div>
				</Section>
			</div>
		</>
	);
};

export default EvolveScholarship;
