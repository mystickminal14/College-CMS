import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { ArrowRight, Award, CalendarDays, Check, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import underline from '../../../assets/decoration.webp';
import expoPhoto from '../../../assets/niti2027/fyp-expo-2026.webp';
import expoPhotoSmall from '../../../assets/niti2027/fyp-expo-2026-480.webp';
import nitiLogo from '../../../assets/niti2027/niti-logo.svg';
import organizerLogo from '../../../assets/niti2027/lbef-apu.webp';
import { APP_URL } from '../../../constants';
import Seo from '../../../context/seo';
import JsonLd from '../../seo/JsonLd';
import { nitiSchema } from '../../seo/schemas';
import { AUDIENCE, AWARDS, CONFERENCE_DAY, CONTACT_PERSON, DATES, EMAIL, PHONE, SECTIONS, SHOWCASE, STAGES, TRACKS } from './data';
import Ridge from './Ridge';

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const ANCHOR = 'scroll-mt-32 lg:scroll-mt-40';
const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0a3f91]';
const RED_BUTTON = `inline-flex items-center justify-center gap-2 rounded-full bg-[#c1272d] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#a01f25] ${FOCUS}`;

/** Section heading with the brush underline used across the website. */
const Heading = ({ children, mark, after }: { children?: ReactNode; mark: string; after?: string }) => (
	<h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-[#0B1220] text-balance md:text-[2.6rem]">
		{children}{' '}
		<span className="relative inline-block text-[#0a3f91]">
			{mark}
			<img src={underline} alt="" aria-hidden="true" className="absolute -bottom-1 left-0 h-2 w-full" />
		</span>
		{after && ` ${after}`}
	</h2>
);

/** Goes to the submission notes on this page; point it at Microsoft CMT once the portal is approved. */
const SubmitButton = ({ className = RED_BUTTON }: { className?: string }) => (
	<a href="#submit" className={className}>
		Submit Abstract <ArrowRight className="h-4 w-4" aria-hidden="true" />
	</a>
);

const formatDate = (iso: string) =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const Niti2027 = () => {
	const { hash } = useLocation();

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

	return (
		<>
			<Seo
				title="NITI 2027 | National Conference on Information Technology and Innovation | LBEF"
				description="Join NITI 2027, the 1st National Conference on Information Technology and Innovation, organized by LBEF College in academic collaboration with APU Malaysia. March 14, 2027, Kathmandu, Nepal."
				keywords="NITI 2027, IT Conference Nepal, National IT Conference, Artificial Intelligence Research Nepal, Computer Science Research Conference, LBEF College Conference, Technology and Innovation Nepal"
				url={`${APP_URL}/niti2027`}
				image={`${APP_URL}/og/niti2027.jpg`}
			/>
			<JsonLd data={nitiSchema} />

			<div className="bg-white text-slate-700">
				{/* hero */}
				<section className="relative overflow-hidden bg-[#082c69] text-white xl:min-h-[33vw]">
					<Ridge className="absolute inset-x-0 bottom-0 h-52 w-full sm:h-72 lg:h-[29.2vw] xl:h-[max(27rem,29.2vw)]" />
					<div className={`${WRAP} relative pb-52 pt-12 sm:pb-72 sm:pt-16 lg:pb-56 lg:pt-20`}>
						<p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-200">Official Conference 2027</p>
						<h1 className="mt-3 max-w-[21ch] text-[2.1rem] font-bold leading-[1.1] tracking-[-0.025em] text-balance sm:text-5xl lg:max-w-[24ch] lg:text-[3.5rem]">
							1st National Conference on Information Technology and Innovation 2027
						</h1>
						<p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-blue-100 md:text-xl">
							From Frameworks to Applications – Applied IT Research for Nepal's Digital Future
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<SubmitButton className={`${RED_BUTTON} focus-visible:ring-white`} />
							<a
								href="#about"
								className="inline-flex items-center rounded-full bg-[#082c69] px-7 py-3.5 font-semibold text-white ring-1 ring-inset ring-white/50 transition-colors hover:bg-white hover:text-[#082c69] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
							>
								Explore Conference
							</a>
						</div>
					</div>
				</section>

				{/* when and where */}
				<div className={`${WRAP} relative -mt-16`}>
					<div className="grid overflow-hidden rounded-2xl border-b-[6px] border-[#c1272d] bg-white shadow-xl shadow-[#082c69]/15 ring-1 ring-slate-200 md:grid-cols-[auto_1fr_1fr]">
						<div className="flex items-center justify-center border-b border-slate-200 px-8 py-5 md:border-b-0 md:border-r lg:px-10">
							<img src={nitiLogo} alt="NITI 2027 by LBEF" width={904} height={764} className="h-28 w-auto" />
						</div>
						<div className="flex items-center gap-5 p-6 lg:p-8">
							<CalendarDays className="h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
							<p>
								<span className="block">Sunday</span>
								<time dateTime={CONFERENCE_DAY} className="block text-2xl font-bold tracking-[-0.02em] text-[#0a3f91] lg:text-3xl">
									March 14, 2027
								</time>
							</p>
						</div>
						<div className="flex items-center gap-5 border-t border-slate-200 p-6 lg:p-8 md:border-l md:border-t-0">
							<MapPin className="h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
							<p>
								<span className="block text-2xl font-bold tracking-[-0.02em] text-[#0a3f91] lg:text-3xl">LBEF College</span>
								<span className="block">Maitidevi, Kathmandu, Nepal</span>
							</p>
						</div>
					</div>
				</div>

				{/* section links; stays under the website header where its menu fits on one row */}
				<nav aria-label="Conference sections" className="z-40 mt-10 border-y border-slate-200 bg-white xl:sticky xl:top-[7rem]">
					<ul className={`${WRAP} flex gap-1 overflow-x-auto py-1.5 [scrollbar-width:none]`}>
						{SECTIONS.map(([id, label]) => (
							<li key={id} className="shrink-0">
								<a
									href={`#${id}`}
									className="block rounded-lg px-3.5 py-2.5 text-[0.95rem] font-medium text-slate-700 hover:bg-[#f0f5fc] hover:text-[#0a3f91] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0a3f91]"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<section id="about" className={`${WRAP} ${ANCHOR} grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-24`}>
					<div>
						<Heading mark="NITI 2027">About</Heading>
						<p className="mt-7 max-w-[62ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">
							Lord Buddha Education Foundation (LBEF College), Nepal's first IT college (est. 1998), in academic
							collaboration with Asia Pacific University of Technology & Innovation (APU), Malaysia, invites original,
							unpublished abstracts from university faculty, researchers, IT industry practitioners, and students across
							Nepal.
						</p>
						<p className="mt-5 max-w-[62ch] text-lg leading-relaxed">
							Alongside oral presentations in two parallel IT tracks, the conference hosts an{' '}
							<a href="#showcase" className={`font-semibold text-[#0a3f91] underline underline-offset-4 ${FOCUS}`}>
								Emerging Research & Project Live Demo / Poster Showcase
							</a>
							.
						</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold text-[#0B1220]">Who can submit</h3>
						<ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
							{AUDIENCE.map(({ icon: Icon, label }) => (
								<li key={label} className="flex items-center gap-4 py-4 text-lg text-slate-900">
									<Icon className="h-6 w-6 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									{label}
								</li>
							))}
						</ul>
					</div>
				</section>

				<section id="tracks" className={`${ANCHOR} bg-[#f4f7fc] py-16 lg:py-24`}>
					<div className={WRAP}>
						<Heading mark="tracks">Conference</Heading>
						<p className="mt-5 max-w-[60ch] text-lg leading-relaxed">
							Two parallel tracks: one for the ideas that systems are built on, one for the systems people use.
						</p>
						<div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
							{TRACKS.map((track) => (
								<article key={track.name} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
									<header
										className={`flex items-start justify-between gap-6 p-6 text-white sm:p-8 ${track.solid ? 'bg-[#a92026]' : 'bg-[#0a3f91]'}`}
									>
										<div>
											<p className="font-medium text-white/85">{track.name}</p>
											<h3 className="mt-1 text-2xl font-bold leading-snug tracking-[-0.015em] sm:min-h-[4.2rem]">{track.title}</h3>
										</div>
										{/* the hero's outline-to-solid idea: an outlined peak for frameworks, a solid one for applications */}
										<svg viewBox="0 0 64 48" className="mt-1 h-12 w-16 shrink-0" aria-hidden="true">
											<path
												d={track.solid ? 'M2 46 24 6l22 40zM50 46 40 28l6-8 16 26z' : 'M2 46 24 6l14 24 8-10 16 26zM24 6l-4 24h18M20 30 2 46M20 30l12 16 6-16 6 16 2-26'}
												fill={track.solid ? '#fff' : 'none'}
												stroke="#fff"
												strokeWidth={1.5}
												strokeLinejoin="round"
											/>
										</svg>
									</header>
									<ul className="divide-y divide-slate-100 px-6 py-3 sm:px-8">
										{track.topics.map((topic) => (
											<li key={topic} className="flex gap-3.5 py-3.5 leading-relaxed text-slate-800">
												<Check
													className={`mt-1 h-4 w-4 shrink-0 ${track.solid ? 'text-[#c1272d]' : 'text-[#0a3f91]'}`}
													strokeWidth={3}
													aria-hidden="true"
												/>
												{topic}
											</li>
										))}
									</ul>
								</article>
							))}
						</div>
					</div>
				</section>

				<section id="showcase" className={`${WRAP} ${ANCHOR} grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24`}>
					<figure>
						<img
							src={expoPhoto}
							srcSet={`${expoPhotoSmall} 480w, ${expoPhoto} 1100w`}
							sizes="(min-width: 1024px) 600px, 100vw"
							alt="A student demonstrating a working sensor project to two visitors at LBEF's FYP Expo 2026"
							width={1100}
							height={733}
							loading="lazy"
							className="w-full rounded-2xl object-cover"
						/>
						<figcaption className="mt-3 text-sm text-slate-600">From LBEF's Final Year Project (FYP) Expo 2026</figcaption>
					</figure>
					<div>
						<Heading mark="Showcase">Emerging Research & Project Live Demo / Poster</Heading>
						<p className="mt-6 max-w-[58ch] text-lg leading-relaxed">
							Not every good idea starts as a paper. Show your innovative IT project, prototype or emerging research
							through a live demonstration or a poster presentation.
						</p>
						<ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
							{SHOWCASE.map(({ icon: Icon, title, text }) => (
								<li key={title}>
									<Icon className="h-7 w-7 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									<h3 className="mt-3 text-lg font-semibold text-[#0B1220]">{title}</h3>
									<p className="mt-1 leading-relaxed">{text}</p>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section id="dates" className={`${ANCHOR} bg-[#f4f7fc] py-16 lg:py-24`}>
					<div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
						<div>
							<Heading mark="dates">Important</Heading>
							<p className="mt-5 max-w-[40ch] text-lg leading-relaxed">
								Abstracts are due by <strong className="text-[#0B1220]">January 18, 2027</strong>. Full papers are optional.
							</p>
							<div className="mt-7">
								<SubmitButton />
							</div>
						</div>
						<ol>
							{DATES.map(([iso, event], i) => {
								const main = iso === CONFERENCE_DAY;
								return (
									<li key={iso} className="relative flex gap-5 pb-3 last:pb-0 sm:gap-7">
										{i < DATES.length - 1 && (
											<span className="absolute bottom-[-1.75rem] left-[0.4375rem] top-7 w-0.5 bg-[#c5d5ec]" aria-hidden="true" />
										)}
										<span
											className={`relative mt-[1.35rem] h-4 w-4 shrink-0 rounded-full border-[3px] ${main ? 'border-[#c1272d] bg-[#c1272d]' : 'border-[#0a3f91] bg-white'}`}
											aria-hidden="true"
										/>
										<div
											className={`grid flex-1 gap-x-6 gap-y-0.5 rounded-xl px-5 sm:grid-cols-[11.5rem_1fr] sm:items-baseline ${main ? 'bg-[#0a3f91] py-6 text-white' : 'bg-white py-4 ring-1 ring-slate-200'}`}
										>
											<time dateTime={iso} className={main ? 'text-lg font-semibold' : 'font-medium text-[#0a3f91]'}>
												{formatDate(iso)}
											</time>
											<span className={main ? 'text-2xl font-bold tracking-[-0.015em]' : 'text-lg font-semibold text-[#0B1220]'}>
												{event}
											</span>
										</div>
									</li>
								);
							})}
						</ol>
					</div>
				</section>

				<section id="submission" className={`${WRAP} ${ANCHOR} py-16 lg:py-24`}>
					<Heading mark="guidelines">Submission</Heading>
					<ol className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-0">
						{STAGES.map((stage, i) => (
							<li key={stage.title} className={i ? 'border-t border-slate-200 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0' : 'lg:pr-14'}>
								<p className="font-semibold text-[#c1272d]">Stage {i + 1}</p>
								<h3 className="mt-1 text-2xl font-bold tracking-[-0.015em] text-[#0a3f91] md:text-3xl">{stage.title}</h3>
								<p className="mt-1 text-lg">{stage.meta}</p>
								<p className="mt-6 font-semibold text-[#0B1220]">{stage.lead}</p>
								<ul className="mt-3 space-y-2.5">
									{stage.items.map((item) => (
										<li key={item} className="flex gap-3 text-lg leading-relaxed">
											<Check className="mt-1.5 h-4 w-4 shrink-0 text-[#0a3f91]" strokeWidth={3} aria-hidden="true" />
											{item}
										</li>
									))}
								</ul>
							</li>
						))}
					</ol>

					<div
						id="submit"
						className={`${ANCHOR} mt-14 flex flex-col gap-6 rounded-2xl bg-[#082c69] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}
					>
						<div>
							<h3 className="text-2xl font-bold tracking-[-0.015em]">
								Online submission opens soon
							</h3>
							<p className="mt-2 max-w-[62ch] text-lg leading-relaxed text-blue-100">
								Submissions will be made through Microsoft CMT. The link will appear here once the portal is ready. Until then, you can prepare your abstract using the guidelines above.
							</p>
						</div>
						<a
							href={`mailto:${EMAIL}`}
							className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#082c69] transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082c69]"
						>
							<Mail className="h-4 w-4" aria-hidden="true" /> Ask a question
						</a>
					</div>

					{/* Wording required by Microsoft CMT; keep it as plain text. */}
					<p className="mt-6">
						ACKNOWLEDGMENT
						<br />
						The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was
						provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as
						for software development and support.
					</p>

					<div className="mt-14">
						<h3 className="text-2xl font-bold tracking-[-0.015em] text-[#0B1220]">Integrity policy</h3>
						<dl className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
							<div className="rounded-2xl p-6 ring-1 ring-slate-200 sm:p-8">
								<dt className="text-lg font-semibold text-[#0B1220]">Similarity check</dt>
								<dd className="mt-2 text-lg leading-relaxed">
									<strong className="block text-3xl font-bold tracking-[-0.02em] text-[#c1272d]">Less than 15%</strong>
									excluding references
								</dd>
							</div>
							<div className="rounded-2xl p-6 ring-1 ring-slate-200 sm:p-8">
								<dt className="text-lg font-semibold text-[#0B1220]">Generative AI disclosure</dt>
								<dd className="mt-2 text-lg leading-relaxed">
									<strong className="block text-3xl font-bold tracking-[-0.02em] text-[#c1272d]">Mandatory</strong>
									for all submissions
								</dd>
							</div>
						</dl>
					</div>
				</section>

				<section id="publication" className={`${ANCHOR} bg-[#f4f7fc] py-16 lg:py-24`}>
					<div className={`${WRAP} grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
						<div>
							<Heading mark="publication">LRJSTM</Heading>
							<p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
								Accepted, presented, and revised full papers will be published in a Conference Special Issue of{' '}
								<strong className="text-[#0B1220]">LBEF Research Journal of Science, Technology and Management</strong>, with
								registered DOIs.
							</p>
							<dl className="mt-7 flex flex-wrap gap-x-12 gap-y-4 border-y border-[#d3e0f2] py-5">
								{[
									['P-ISSN', '2705-4683'],
									['E-ISSN', '2705-4748'],
								].map(([name, value]) => (
									<div key={name}>
										<dt>{name}</dt>
										<dd className="text-2xl font-bold tabular-nums text-[#0a3f91]">{value}</dd>
									</div>
								))}
							</dl>
							<p className="mt-6 text-lg leading-relaxed">All accepted abstracts will appear in the Digital Abstract Book.</p>
							<Link to="/lrjstm" className={`mt-5 inline-flex items-center gap-2 text-lg font-semibold text-[#0a3f91] underline underline-offset-4 ${FOCUS}`}>
								Visit the LBEF journal <ArrowRight className="h-4 w-4" aria-hidden="true" />
							</Link>
						</div>
						<div>
							<Heading mark="Awards" />
							<ul className="mt-6 space-y-3">
								{AWARDS.map(({ title, note }) => (
									<li key={title} className="flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-slate-200">
										<Award className="h-7 w-7 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
										<p className="text-lg font-semibold leading-snug text-[#0B1220]">
											{title}
											{note && <span className="block text-base font-normal text-slate-600">{note}</span>}
										</p>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				<section id="contact" className={`${WRAP} ${ANCHOR} grid gap-14 py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-24`}>
					<div>
						<Heading mark="institution">Organizing</Heading>
						<div className="mt-8 max-w-[40rem] rounded-2xl px-5 py-8 text-center ring-1 ring-slate-200 sm:px-8 sm:py-10">
							<img
								src={organizerLogo}
								alt="LBEF College, the first IT college of Nepal, in academic collaboration with Asia Pacific University of Technology & Innovation (APU)"
								width={1100}
								height={382}
								loading="lazy"
								className="mx-auto h-auto w-full max-w-[30rem]"
							/>
							<p className="mt-8 text-lg text-[#0B1220]">Research Department</p>
							<p className="mt-1 text-xl font-semibold leading-snug text-[#0B1220] text-balance">
								Lord Buddha Education Foundation (The First IT College of Nepal)
							</p>
						</div>
					</div>
					<div>
						<Heading mark="inquiries">Conference</Heading>
						<p className="mt-6 text-lg leading-relaxed">Questions about tracks, submissions or attending? Write or call us.</p>
						<ul className="mt-6 space-y-3 text-lg">
							<li>
								<a href={`mailto:${EMAIL}`} className={`flex items-center gap-4 rounded-xl p-5 font-semibold text-[#0a3f91] ring-1 ring-slate-200 transition-colors hover:bg-[#f0f5fc] ${FOCUS}`}>
									<Mail className="h-6 w-6 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									<span className="break-all">{EMAIL}</span>
								</a>
							</li>
							<li>
								<a href="tel:+97714544356" className={`flex items-center gap-4 rounded-xl p-5 font-semibold text-[#0a3f91] ring-1 ring-slate-200 transition-colors hover:bg-[#f0f5fc] ${FOCUS}`}>
									<Phone className="h-6 w-6 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									{PHONE}
								</a>
							</li>
							<li>
								<a href={`tel:+977${CONTACT_PERSON.phone}`} className={`flex items-center gap-4 rounded-xl p-5 font-semibold text-[#0a3f91] ring-1 ring-slate-200 transition-colors hover:bg-[#f0f5fc] ${FOCUS}`}>
									<Phone className="h-6 w-6 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									<span>
										<span className="block text-base font-medium text-slate-700">{CONTACT_PERSON.name}</span>
										{CONTACT_PERSON.phone}
									</span>
								</a>
							</li>
						</ul>
					</div>
				</section>

			</div>
		</>
	);
};

export default Niti2027;
