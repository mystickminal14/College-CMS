import { useEffect } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
	Ambulance,
	Bandage,
	BedDouble,
	ChevronDown,
	HeartHandshake,
	Mail,
	MapPin,
	MessagesSquare,
	Phone,
	Presentation,
	Sprout,
	Stethoscope,
	Thermometer,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import frontlineLogo from '../../../assets/sanjeevani/frontline-hospital.webp';
import infirmaryPhoto from '../../../assets/infrastructure/infirmary-01.webp';
import bedsPhoto from '../../../assets/infrastructure/infirmary-02.webp';
import buildingPhoto from '../../../assets/infrastructure/block-laligurans.webp';
import lbefLogo from '../../../assets/sanjeevani/lbef-college.webp';
import Seo from '../../../context/seo';
import { APP_URL } from '../../../constants';

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
	{
		icon: Stethoscope,
		title: 'Medical support',
		text: 'Frontline Hospital personnel on campus, 7 AM to 3 PM on working days.',
	},
	{ icon: Bandage, title: 'First aid', text: 'Help for minor injuries and immediate health concerns.' },
	{
		icon: Thermometer,
		title: 'Health screening',
		text: 'Initial screening by a medical professional at the infirmary.',
	},
	{
		icon: BedDouble,
		title: 'Campus infirmary',
		text: 'A dedicated two-bed space for basic assistance and initial care.',
	},
	{
		icon: Ambulance,
		title: 'Emergency ambulance',
		text: 'From Frontline Hospital, subject to availability and emergency procedures.',
	},
];

const MOMENTS = ['A sudden fever before an exam.', 'A fall during an event.', 'A headache that will not let you focus.'];

const STEPS: [string, string][] = [
	['Visit the infirmary', 'Come to the Sanjeevani facility on campus.'],
	['Share your concern', 'Tell the medical support person how you feel.'],
	['Receive assistance', 'Get first aid or initial support for your condition.'],
	['Follow guidance', 'If you need more care, follow the advice and go to a suitable facility.'],
];

const WELLNESS: { icon: LucideIcon; title: string; text: string }[] = [
	{
		icon: MessagesSquare,
		title: 'One-to-one consultations',
		text: 'A supportive, non-judgemental space to discuss personal concerns, emotional challenges and mental well-being.',
	},
	{
		icon: Presentation,
		title: 'Mental health seminars',
		text: 'Doctor-led interactive sessions on stress management, anxiety, emotional resilience and self-care.',
	},
	{
		icon: Sprout,
		title: 'Wellness awareness',
		text: 'Helping students develop healthy habits, maintain a balanced lifestyle and recognise when to seek professional support.',
	},
];

const FAQS: [string, string][] = [
	[
		'What is LBEF Sanjeevani?',
		'A healthcare and wellbeing initiative by LBEF with Frontline Hospital, offering basic medical assistance and selected healthcare benefits.',
	],
	['Where can I find it?', 'On the ground floor of the Laliguras Building, LBEF Campus.'],
	['When is medical support available?', '7:00 AM to 3:00 PM on official campus working days.'],
	[
		'What help is available on campus?',
		'Basic medical assistance, first aid and initial screening. It does not replace specialised hospital treatment.',
	],
	[
		'Is an ambulance available?',
		'Yes, from Frontline Hospital, subject to availability and emergency service procedures.',
	],
	[
		'Who can get the benefits?',
		'LBEF students, staff, members and eligible dependents who meet the document conditions.',
	],
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const H2 = 'text-[2rem] font-bold leading-tight tracking-[-0.025em] text-[#0a3f91] md:text-[2.75rem]';
const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0a3f91]';

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const Sanjeevani = () => {
	const { hash } = useLocation();

	// The page loads after the browser has tried to jump to a #section link, so jump again here.
	useEffect(() => {
		if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
	}, [hash]);

	return (
	<>
		<Seo
			title="LBEF Sanjeevani – Healthcare on Campus | LBEF College Nepal"
			description="LBEF Sanjeevani brings first aid, health screening and hospital benefits to LBEF students, faculty and staff, with Frontline Hospital. On campus 7 AM to 3 PM on working days."
			url={`${APP_URL}/lbef-sanjeevani`}
		/>

		<div className="bg-white text-slate-700">
			{/* hero: the real infirmary, running to the edge of the screen */}
			<section className="relative bg-[#f4f7fc]">
				<div className={`${WRAP} lg:grid lg:min-h-[43rem] lg:grid-cols-2 lg:items-center`}>
					<div className="py-10 lg:pb-28 lg:pr-12 lg:pt-14">
						<div className="flex items-center gap-5">
							<img src={lbefLogo} alt="LBEF College" width={116} height={58} className="mix-blend-multiply" />
							<span className="h-11 w-px bg-slate-300" aria-hidden="true" />
							<img src={frontlineLogo} alt="Frontline Hospital" width={154} height={58} className="mix-blend-multiply" />
						</div>
						<h1 className="mt-9 text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0a3f91] text-balance md:text-[3.3rem] xl:text-[4rem]">
							When you feel unwell, care should be close by.
						</h1>
						<p className="mt-6 max-w-[52ch] text-lg leading-relaxed xl:text-xl xl:leading-relaxed">
							<strong className="text-slate-900">LBEF Sanjeevani</strong> brings first aid, health screening and
							hospital benefits to our students, faculty and staff, with Frontline Hospital.
						</p>
						<div className="mt-8 flex flex-wrap items-center gap-3">
							<a
								href="#get-care"
								className={`rounded-md bg-[#c1272d] px-7 py-4 text-lg font-semibold text-white hover:bg-[#a01f25] ${FOCUS}`}
							>
								Get care on campus
							</a>
							<a
								href="tel:014544356"
								className={`inline-flex items-center gap-2 rounded-md px-6 py-4 text-lg font-semibold text-[#0a3f91] ring-1 ring-inset ring-[#b5c9e6] hover:bg-white ${FOCUS}`}
							>
								<Phone className="h-4 w-4" aria-hidden="true" /> Call 01-4544356
							</a>
						</div>
					</div>
				</div>
				<img
					src={infirmaryPhoto}
					alt="The LBEF infirmary, with two adjustable hospital beds and a consultation desk"
					width={1400}
					height={933}
					fetchPriority="high"
					className="aspect-[3/2] w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-1/2 lg:object-[45%_50%]"
				/>
			</section>

			{/* when and where */}
			<div className={`${WRAP} relative -mt-10 lg:-mt-16`}>
				<div className="grid gap-6 rounded-2xl border-b-[8px] border-[#c1272d] bg-[#0a3f91] px-6 py-9 text-lg text-white sm:px-12 lg:py-11 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-12">
					<div>
						<p className="text-blue-100">Medical support on campus</p>
						<p className="mt-1 text-[2.7rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[4rem] xl:text-[4.75rem]">7 AM to 3 PM</p>
						<p className="mt-1">on official campus working days</p>
					</div>
					<div className="flex gap-4 border-t border-white/25 pt-6 md:border-l md:border-t-0 md:py-3 md:pl-12">
						<MapPin className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
						<div>
							<p className="text-xl font-semibold xl:text-2xl">Ground floor, Laliguras Building</p>
							<p className="mt-1 text-blue-100">Two-bed infirmary</p>
						</div>
					</div>
				</div>
			</div>

			<section className={`${WRAP} py-20 lg:py-28`}>
				<h2 className="text-xl font-semibold text-[#c1272d]">Why this matters</h2>
				<div className="mt-5 grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
					<div>
						<p className="text-[1.75rem] font-bold leading-[1.3] tracking-[-0.025em] text-[#0a3f91] md:text-[2.2rem] xl:text-[2.6rem]">
							{MOMENTS.map((m) => (
								<span key={m} className="block">{m} </span>
							))}
						</p>
						<p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-slate-800">
							In moments like these, nobody should have to wonder where to turn.
						</p>
					</div>
					<div className="space-y-8 lg:pt-2">
						<div>
							<h3 className="text-xl font-semibold text-slate-900">Help without the wait to travel</h3>
							<p className="mt-2 text-lg leading-relaxed">First aid and initial screening are right here on campus.</p>
						</div>
						<div>
							<h3 className="text-xl font-semibold text-slate-900">Room to focus on learning</h3>
							<p className="mt-2 text-lg leading-relaxed">
								A campus that looks after health helps people study and work with more confidence.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="bg-[#f4f7fc] py-16 lg:py-24">
				<div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
					<img
						src={bedsPhoto}
						alt="Both infirmary beds beside the medical support desk"
						width={1400}
						height={933}
						loading="lazy"
						className="aspect-[3/2] w-full rounded-2xl object-cover object-[70%_50%] lg:aspect-auto lg:h-full"
					/>
					<div>
						<h2 className={H2}>Care on campus</h2>
						<ul className="mt-6 divide-y divide-[#d3e0f2]">
							{SERVICES.map(({ icon: Icon, title, text }) => (
								<li key={title} className="flex gap-5 py-5 last:pb-0">
									<Icon className="mt-0.5 h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									<div>
										<h3 className="text-xl font-semibold text-slate-900">{title}</h3>
										<p className="mt-1 text-lg leading-relaxed">{text}</p>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<section id="get-care" className={`${WRAP} grid scroll-mt-24 gap-10 py-16 lg:grid-cols-[1fr_28rem] lg:gap-20 lg:py-24`}>
				<div>
					<h2 className={H2}>How to get care on campus</h2>
					<ol className="mt-10">
						{STEPS.map(([title, text], i) => (
							<li key={title} className="relative flex gap-6 pb-9 last:pb-0">
								{i < STEPS.length - 1 && (
									<span className="absolute bottom-0 left-[1.6875rem] top-0 w-0.5 bg-[#d3e0f2]" aria-hidden="true" />
								)}
								<span
									className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0a3f91] text-lg font-semibold text-white"
									aria-hidden="true"
								>
									{i + 1}
								</span>
								<div className="pt-1.5">
									<h3 className="text-xl font-semibold text-slate-900">{title}</h3>
									<p className="mt-1.5 text-lg leading-relaxed">{text}</p>
								</div>
							</li>
						))}
					</ol>
				</div>
				<figure>
					<img
						src={buildingPhoto}
						alt="The Laliguras Building, with cream and orange-red walls"
						width={733}
						height={1100}
						loading="lazy"
						className="aspect-[4/3] w-full rounded-2xl object-cover object-bottom lg:aspect-[4/5]"
					/>
					<figcaption className="mt-3 flex items-start gap-2">
						<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c1272d]" aria-hidden="true" />
						<span>
							Look for the Laliguras Building. The infirmary is on the ground floor.{' '}
							<Link to="/infrastructure" className={`font-semibold text-[#0a3f91] underline underline-offset-4 ${FOCUS}`}>
								Explore our campus infrastructure
							</Link>
						</span>
					</figcaption>
				</figure>
			</section>

			<section id="wellness-wednesday" className="scroll-mt-24 bg-[#f4f7fc] py-16 lg:py-24">
				<div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
					<div>
						<h2 className={H2}>Wellness Wednesday</h2>
						<p className="mt-3 text-xl font-semibold text-[#c1272d]">Because your mental health matters.</p>
						<div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed">
							<p>
								At LBEF, we believe that a healthy mind is just as important as a healthy body. Through LBEF
								Sanjeevani, we go beyond everyday nursing and first aid services to support the emotional and mental
								well-being of our students.
							</p>
							<p>
								Our Wellness Wednesday initiative provides students with an opportunity to connect with a registered
								medical practitioner, discuss their concerns and develop healthier ways to navigate academic and
								personal challenges.
							</p>
							<p>
								Through this initiative, we aim to break the stigma surrounding mental health and create a campus
								culture where every student feels heard, valued and supported.
							</p>
						</div>
					</div>
					<div>
						<h3 className="text-2xl font-bold text-[#0a3f91]">What we offer</h3>
						<ul className="mt-2 divide-y divide-[#d3e0f2]">
							{WELLNESS.map(({ icon: Icon, title, text }) => (
								<li key={title} className="flex gap-5 py-6 last:pb-0">
									<Icon className="mt-0.5 h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									<div>
										<h4 className="text-xl font-semibold text-slate-900">{title}</h4>
										<p className="mt-1 text-lg leading-relaxed">{text}</p>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className={`${WRAP} mt-12 lg:mt-16`}>
					<div className="border-t border-[#d3e0f2] pt-10">
						<p className="text-[1.6rem] font-bold leading-[1.3] tracking-[-0.025em] text-[#0a3f91] text-balance md:text-[2rem]">
							It's okay to ask for help. It's okay to take a pause. At LBEF, you are never alone.
						</p>
						<p className="mt-3 text-lg">Take care of yourself as you EVOLVE with LBEF.</p>
					</div>
				</div>
			</section>

			<section id="menstrual-health" className={`${WRAP} scroll-mt-24 py-16 lg:py-24`}>
				<div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
					<div>
						<h2 className={H2}>Menstrual health and hygiene</h2>
						<p className="mt-6 flex items-start gap-4 text-xl font-semibold leading-relaxed text-slate-900">
							<HeartHandshake className="mt-0.5 h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
							Your comfort matters. Your health matters. You matter.
						</p>
					</div>
					<div className="max-w-[60ch] space-y-4 text-lg leading-relaxed lg:pt-2">
						<p>
							At LBEF, we are committed to ensuring the comfort, dignity and well-being of our female students.{' '}
							<strong className="text-slate-900">
								Sanitary pads are readily available at LBEF Sanjeevani whenever needed
							</strong>
							, ensuring that menstrual health needs do not interrupt their academic activities or campus experience.
						</p>
						<p>
							We encourage students to seek assistance from our nursing staff without hesitation, in a supportive and
							respectful environment.
						</p>
					</div>
				</div>
			</section>

			<section className="border-y border-[#d3e0f2]">
				<div className={`${WRAP} grid items-center gap-8 py-12 md:grid-cols-[auto_1fr] md:gap-14`}>
					<img src={frontlineLogo} alt="Frontline Hospital" width={154} height={58} className="mix-blend-multiply" />
					<div>
						<h2 className="text-2xl font-bold text-[#0a3f91]">Our healthcare partner</h2>
						<p className="mt-2 max-w-[75ch] text-lg leading-relaxed">
							Frontline Hospital, Purano Baneshwor, Kathmandu, supports LBEF with medical personnel, campus
							healthcare assistance, health awareness activities, emergency ambulance arrangements and selected
							hospital services at agreed concessions.
						</p>
					</div>
				</div>
			</section>

			<section className={`${WRAP} grid gap-12 py-16 lg:grid-cols-[1.7fr_1fr] lg:gap-16 lg:py-20`}>
				<div>
					<h2 className={H2}>Questions</h2>
					<div className="mt-6 border-t border-slate-200">
						{FAQS.map(([q, a], i) => (
							<details key={q} open={i === 0} className="group border-b border-slate-200">
								<summary
									className={`flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden ${FOCUS}`}
								>
									{q}
									<ChevronDown
										className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none"
										aria-hidden="true"
									/>
								</summary>
								<p className="max-w-[68ch] pb-6 text-lg leading-relaxed">{a}</p>
							</details>
						))}
					</div>
				</div>

				<aside className="self-start rounded-2xl bg-[#f4f7fc] p-7 text-lg">
					<h2 className="text-2xl font-bold text-[#0a3f91]">Contact Sanjeevani</h2>
					<ul className="mt-5 space-y-3">
						<li className="flex items-center gap-3">
							<Phone className="h-5 w-5 shrink-0 text-[#c1272d]" aria-hidden="true" />
							<a href="tel:014544356" className={`hover:underline ${FOCUS}`}>01-4544356</a>
						</li>
						<li className="flex items-center gap-3">
							<Mail className="h-5 w-5 shrink-0 text-[#c1272d]" aria-hidden="true" />
							<a href="mailto:sanjeevani@lbef.edu.np" className={`break-all hover:underline ${FOCUS}`}>
								sanjeevani@lbef.edu.np
							</a>
						</li>
					</ul>
					<p className="mt-6 border-t border-[#d3e0f2] pt-5 leading-relaxed">
						Sanjeevani also helps students with insurance claims.{' '}
						<Link to="/lbef-edushield" className={`font-semibold text-[#0a3f91] underline underline-offset-4 ${FOCUS}`}>
							See LBEF EduShield
						</Link>
					</p>
				</aside>
			</section>
		</div>
	</>
	);
};

export default Sanjeevani;
