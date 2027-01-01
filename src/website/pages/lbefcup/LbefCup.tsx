import { useEffect, useLayoutEffect } from 'react';
import { ArrowRight, Award, Check, ChevronDown, Download, FileText, MapPin, MessageCircle, Phone, Trophy } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import eventClubLogo from '../../../assets/lbefcup/event-club.webp';
import frontlineLogo from '../../../assets/lbefcup/frontline-hospital.webp';
import nebLogo from '../../../assets/lbefcup/neb-result-news.webp';
import paymentQr from '../../../assets/lbefcup/fonepay-qr.png';
import teamsPhoto from '../../../assets/campaign/basketball.webp';
import teamsPhotoSmall from '../../../assets/campaign/basketball-480.webp';
import { APP_URL } from '../../../constants';
import Seo from '../../../context/seo';
import JsonLd from '../../seo/JsonLd';
import { lbefCupSchema } from '../../seo/schemas';
import { BowledArt, CourtArt } from './art';
import {
	BENEFITS,
	CONTACTS,
	DATES,
	DOCUMENTS,
	DOWNLOADS,
	FACILITIES,
	FORM_PDF,
	GLANCE,
	OBJECTIVES,
	PAYMENT_STEPS,
	QR_DOWNLOAD,
	RULES,
	RULES_PDF,
	SECTIONS,
	STEPS,
} from './data';
import StageFlow from './StageFlow';
import { ANCHOR, FOCUS, GHOST, OUTLINE, RED, WHITE, WRAP } from './styles';
import { Heading, Section, Steps } from './ui';
import './lbefcup.css';

const FACTS: [string, string][] = [
	['24 teams only', 'One team per college'],
	['Rs. 7,500/-', 'Per team'],
	['25–29 January 2027', 'Magh 11–15, 2083'],
	['Royal Sports Park', 'Budhanilkantha'],
];

const PARTNERS = [
	{ role: 'Organised by', name: 'LBEF Event Club', logo: eventClubLogo, width: 150, height: 136 },
	{ role: 'Match coverage partner', name: 'NEB Result & News', logo: nebLogo, width: 274, height: 121 },
	{ role: 'Medical partner', name: 'Frontline Hospital', logo: frontlineLogo, width: 409, height: 143 },
];

const LbefCup = () => {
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
				title="LBEF Cup 2027 | Inter-College +2 Cricsal Tournament | LBEF College"
				description="Join LBEF Cup 2027, an inter-college +2 level Cricsal tournament organised by LBEF Event Club. Compete for NPR 100,000, represent your college and showcase your cricketing talent in Kathmandu."
				keywords="LBEF Cup 2027, Inter College Cricket Tournament Nepal, +2 Cricket Tournament Nepal, Cricsal Tournament, LBEF Event Club, College Sports Nepal, Cricket Tournament Kathmandu"
				url={`${APP_URL}/lbef-cup`}
				image={`${APP_URL}/og/lbef-cup.jpg`}
			/>
			<JsonLd data={lbefCupSchema} />

			<div className="bg-white text-slate-700">
				{/* hero */}
				<section className="relative overflow-hidden bg-white">
					<BowledArt className="absolute -right-10 bottom-0 h-72 w-auto max-w-none sm:right-0 sm:h-96 lg:h-[min(94%,40vw)]" />
					<div className={`${WRAP} relative pb-72 pt-10 sm:pb-96 sm:pt-14 lg:pb-20 lg:pt-16`}>
						<p className="font-semibold uppercase tracking-[0.12em] text-[#c1272d]">LBEF Event Club presents</p>
						<h1 className="mt-3 text-[clamp(3.6rem,17vw,8.25rem)] font-black uppercase leading-[0.88] tracking-[-0.035em] text-[#0a3f91] lg:text-[clamp(6rem,9.4vw,8.25rem)]">
							LBEF Cup <span className="block text-[#c1272d]">2027</span>
						</h1>
						<p className="mt-6 max-w-[22ch] text-2xl font-bold leading-snug tracking-[-0.015em] text-[#0B1220] md:text-3xl">
							Inter-College +2 Level Cricsal Tournament
						</p>
						<p className="mt-2 text-lg italic md:text-xl">Play Together. Compete with Pride.</p>
						<div className="mt-7 flex flex-wrap gap-3">
							<a href="#register" className={RED}>
								Register Your Team <ArrowRight className="h-4 w-4" aria-hidden="true" />
							</a>
							<a href="#tournament" className={OUTLINE}>
								Explore Tournament
							</a>
						</div>
					</div>
				</section>

				{/* the cash prize and the facts */}
				<div className="relative bg-[#0a3f91] text-white">
					<dl className={`${WRAP} grid gap-y-6 py-8 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-x-16 xl:grid-cols-[auto_auto_1fr] xl:gap-x-20 lg:py-10`}>
						<div>
							<dt className="text-lg font-semibold">Winner</dt>
							<dd className="whitespace-nowrap text-[2.8rem] font-black leading-none tracking-[-0.02em] sm:text-6xl lg:text-7xl">NPR 100,000</dd>
						</div>
						<div>
							<dt className="font-semibold text-blue-100">Runner-up</dt>
							<dd className="whitespace-nowrap text-3xl font-bold leading-none tracking-[-0.015em] text-blue-100 lg:text-4xl">NPR 75,000</dd>
						</div>
						<div className="border-t border-white/30 pt-5 sm:col-span-2 xl:col-span-1 xl:border-l xl:border-t-0 xl:pb-1 xl:pl-10 xl:pt-1">
							<dt className="font-semibold">Registration closes</dt>
							<dd className="text-2xl font-bold tracking-[-0.015em]">4 January 2027</dd>
						</div>
					</dl>
				</div>
				<div className="border-b border-slate-200">
					<ul className={`${WRAP} grid grid-cols-2 lg:grid-cols-4`}>
						{FACTS.map(([value, note], i) => (
							<li
								key={value}
								className={`py-5 lg:py-7 ${i % 2 ? 'border-l pl-4 sm:pl-6' : 'pr-3'} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''} border-slate-200`}
							>
								<strong className="block text-lg font-bold leading-snug tracking-[-0.015em] text-[#0a3f91] sm:text-xl xl:text-2xl">{value}</strong>
								{note}
							</li>
						))}
					</ul>
				</div>

				{/* section links; stays under the website header where its menu fits on one row */}
				<nav aria-label="Tournament sections" className="z-40 border-b border-slate-200 bg-white xl:sticky xl:top-[7rem]">
					<div className={`${WRAP} flex items-center justify-between gap-6`}>
						<ul className="flex gap-1 overflow-x-auto py-1.5 [scrollbar-width:none] xl:-ml-3.5">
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
						<a href="#register" className={`hidden shrink-0 rounded-full bg-[#c1272d] px-5 py-2 text-[0.95rem] font-semibold text-white hover:bg-[#a01f25] xl:block ${FOCUS}`}>
							Register your team
						</a>
					</div>
				</nav>

				<Section id="tournament">
					<div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.35fr] lg:items-end">
						<Heading mark="at a glance">The tournament</Heading>
						<p className="max-w-[62ch] text-lg leading-relaxed">
							LBEF Cup is an inter-college Cricsal tournament for Grade 11 and Grade 12 students, organised by LBEF Event
							Club. Twenty-four colleges will compete over five match days at Royal Sports Park, Budhanilkantha, for a cash
							prize of NPR 100,000 for the winner and NPR 75,000 for the runner-up.
						</p>
					</div>
					<dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-10">
						{GLANCE.map(({ label, value, note }, i) => (
							<div key={label} className={`border-t-[3px] pt-4 ${i < 4 ? 'border-[#0a3f91]' : 'border-[#c1272d]'}`}>
								<dt>{label}</dt>
								<dd>
									<span className={`mt-1 block text-[1.55rem] font-bold leading-tight tracking-[-0.025em] sm:text-3xl xl:text-4xl ${i < 4 ? 'text-[#0a3f91]' : 'text-[#c1272d]'}`}>{value}</span>
									<span className="mt-1 block">{note}</span>
								</dd>
							</div>
						))}
					</dl>

					<h3 className="mt-20 text-2xl font-bold tracking-[-0.015em] text-[#0B1220] md:text-3xl">Why we play</h3>
					<ul className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-5">
						{OBJECTIVES.map(({ icon: Icon, title, text }) => (
							<li key={title} className="bg-white p-6 last:sm:col-span-2 last:lg:col-span-1">
								<Icon className="h-8 w-8 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
								<h4 className="mt-4 text-lg font-semibold text-[#0a3f91]">{title}</h4>
								<p className="mt-1 leading-relaxed">{text}</p>
							</li>
						))}
					</ul>
				</Section>

				<Section id="prizes" tint className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
					<div>
						<Heading mark="NPR 100,000">Play for</Heading>
						{/* podium */}
						<div className="mt-10 grid sm:grid-cols-[1.45fr_1fr] sm:items-end">
							<div className="rounded-t-2xl bg-[#c1272d] p-7 text-white sm:px-9 sm:py-10">
								<Trophy className="h-16 w-16 sm:h-20 sm:w-20" strokeWidth={1.4} aria-hidden="true" />
								<h3 className="mt-8 text-xl font-semibold sm:mt-12">Winner</h3>
								<p className="whitespace-nowrap text-[2.5rem] font-black leading-none tracking-[-0.02em] sm:text-5xl xl:text-6xl">NPR 100,000</p>
								<p className="mt-3 text-lg">Trophy and medals</p>
							</div>
							<div className="rounded-b-2xl bg-[#0a3f91] p-7 text-white sm:rounded-bl-none sm:rounded-tr-2xl sm:px-8">
								<h3 className="text-lg font-semibold">Runner-up</h3>
								<p className="whitespace-nowrap text-3xl font-bold leading-none tracking-[-0.015em] xl:text-4xl">NPR 75,000</p>
								<p className="mt-3 text-lg">Trophy and medals</p>
							</div>
						</div>
					</div>
					<div>
						<h3 className="text-2xl font-bold tracking-[-0.015em] text-[#0B1220]">Individual awards</h3>
						<ul className="mt-5 divide-y divide-[#cfdcee] border-y border-[#cfdcee]">
							{['Player of the Tournament', 'Best Batsman'].map((award) => (
								<li key={award} className="flex items-center gap-4 py-5 text-xl font-semibold text-[#0a3f91]">
									<Award className="h-8 w-8 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
									{award}
								</li>
							))}
						</ul>
						<p className="mt-5 leading-relaxed">
							Individual awards will be decided on tournament performance and the criteria communicated by the organising team.
						</p>
					</div>
				</Section>

				<Section id="format">
					<div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.35fr] lg:items-end">
						<Heading mark="works">How it</Heading>
						<p className="max-w-[62ch] text-lg leading-relaxed">
							24 teams start in six groups of four, and one college lifts the trophy. Each dot below is a team; the red ones go through.
						</p>
					</div>
					<div className="mt-2">
						<StageFlow />
					</div>
					<dl className="mt-8 grid grid-cols-2 gap-y-6 border-y border-slate-200 py-6 md:grid-cols-4">
						{[
							['Teams', '24'],
							['Total matches', '45'],
							['Overs per side', '10'],
							['Daily start', '8:00 AM'],
						].map(([label, value]) => (
							<div key={label} className="flex flex-col-reverse text-center">
								<dt>{label}</dt>
								<dd className="text-3xl font-bold tracking-[-0.02em] text-[#0a3f91] md:text-4xl">{value}</dd>
							</div>
						))}
					</dl>

					<h3 className="mt-20 text-2xl font-bold tracking-[-0.015em] text-[#0B1220] md:text-3xl">Fixtures and match schedule</h3>
					<div className="mt-6 grid gap-6 md:grid-cols-2 lg:gap-10">
						{[
							{ bs: 'Magh 11–14', ad: '25–28 January 2027', title: 'Group stage', text: 'Up to 9 matches a day', red: false },
							{ bs: 'Magh 15', ad: '29 January 2027', title: 'Super Six, semi-finals and final', text: '6 + 2 + 1 = 9 matches in total', red: true },
						].map((day) => (
							<div key={day.bs} className={`border-t-[3px] pt-5 ${day.red ? 'border-[#c1272d]' : 'border-[#0a3f91]'}`}>
								<p className={`text-3xl font-bold tracking-[-0.025em] md:text-4xl ${day.red ? 'text-[#c1272d]' : 'text-[#0a3f91]'}`}>{day.ad}</p>
								<p className="mt-1 text-lg">{day.bs}, 2083</p>
								<h4 className="mt-4 text-xl font-semibold text-[#0B1220]">{day.title}</h4>
								<p className="mt-1 text-lg">{day.text}, starting from 8:00 AM</p>
							</div>
						))}
					</div>
					<p className="mt-10 max-w-[80ch] text-lg leading-relaxed">
						Each match is 10 overs per side and lasts about 45–50 minutes, with a 10-minute gap between matches. The detailed
						tie-sheet, fixtures, timings, qualification criteria and playing conditions will be shared at the tie-sheet draw.
					</p>
				</Section>

				<Section id="support" tint>
					<Heading mark="for every team">Support</Heading>
					<ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
						{FACILITIES.map(({ icon: Icon, title, text }) => (
							<li key={title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
								<span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c1272d] text-white">
									<Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
								</span>
								<h3 className="mt-5 text-xl font-semibold text-[#0a3f91]">{title}</h3>
								<p className="mt-1.5 leading-relaxed">{text}</p>
							</li>
						))}
					</ul>
					<h3 className="mt-16 text-2xl font-bold tracking-[-0.015em] text-[#0B1220] md:text-3xl">Why take part</h3>
					<div className="mt-6 grid gap-10 md:grid-cols-2 lg:gap-16">
						{BENEFITS.map(({ title, items }, i) => (
							<div key={title} className={`border-t-[3px] pt-5 ${i ? 'border-[#c1272d]' : 'border-[#0a3f91]'}`}>
								<h4 className={`text-xl font-bold ${i ? 'text-[#c1272d]' : 'text-[#0a3f91]'}`}>{title}</h4>
								<ul className="mt-4 space-y-3">
									{items.map((item) => (
										<li key={item} className="flex gap-3 text-lg leading-relaxed">
											<Check className={`mt-1.5 h-4 w-4 shrink-0 ${i ? 'text-[#c1272d]' : 'text-[#0a3f91]'}`} strokeWidth={3} aria-hidden="true" />
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Section>

				<Section id="dates" className="grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
					<div>
						<Heading mark="dates">Important</Heading>
						<p className="mt-5 max-w-[40ch] text-lg leading-relaxed">
							Registration closes on <strong className="text-[#0B1220]">4 January 2027</strong>. Dates in the Nepali calendar are
							for 2083.
						</p>
						<a href="#register" className={`mt-7 ${RED}`}>
							Register Your Team <ArrowRight className="h-4 w-4" aria-hidden="true" />
						</a>
					</div>
					<ol>
						{DATES.map(({ iso, date, bs, title, text, main }, i) => (
							<li key={iso} className="relative flex gap-5 pb-4 last:pb-0 sm:gap-7">
								{i < DATES.length - 1 && <span className="absolute bottom-[-1.75rem] left-[0.4375rem] top-7 w-0.5 bg-[#c5d5ec]" aria-hidden="true" />}
								<span
									className={`relative mt-[1.6rem] h-4 w-4 shrink-0 rounded-full border-[3px] ${main || !i ? 'border-[#c1272d] bg-[#c1272d]' : 'border-[#0a3f91] bg-white'}`}
									aria-hidden="true"
								/>
								<div className={`grid flex-1 gap-x-6 gap-y-1 rounded-xl p-5 sm:grid-cols-[13rem_1fr] ${main ? 'bg-[#0a3f91] text-white' : 'ring-1 ring-slate-200'}`}>
									<p>
										<time dateTime={iso} className={`block font-semibold ${main ? '' : i ? 'text-[#0a3f91]' : 'text-[#c1272d]'}`}>
											{date}
										</time>
										{bs}
									</p>
									<div>
										<h3 className={`font-semibold leading-snug ${main ? 'text-2xl' : 'text-lg text-[#0B1220]'}`}>{title}</h3>
										<p className={`mt-1 leading-relaxed ${main ? 'text-blue-100' : ''}`}>{text}</p>
									</div>
								</div>
							</li>
						))}
					</ol>
				</Section>

				{/* registration */}
				<section id="register" className={`${ANCHOR} bg-[#0a3f91] py-16 text-white lg:py-24`}>
					<div className={WRAP}>
						<div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
							<div>
								<h2 className="max-w-[16ch] text-4xl font-black leading-[1.05] tracking-[-0.035em] text-balance md:text-6xl">
									Ready to represent your college?
								</h2>
								<p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-blue-100 md:text-xl">
									Only 24 colleges can participate, one team per college. Places go on a first come, first served basis.
								</p>
							</div>
							<dl className="grid grid-cols-2 gap-6 border-t border-white/30 pt-6">
								<div>
									<dt className="text-blue-100">Registration deadline</dt>
									<dd className="whitespace-nowrap text-xl font-bold tracking-[-0.02em] sm:text-2xl lg:text-xl xl:text-2xl">4 January 2027</dd>
								</div>
								<div>
									<dt className="text-blue-100">Fee per team</dt>
									<dd className="whitespace-nowrap text-xl font-bold tracking-[-0.02em] sm:text-2xl lg:text-xl xl:text-2xl">Rs. 7,500/-</dd>
								</div>
							</dl>
						</div>
						<Steps items={STEPS} light className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4" />
						<div className="mt-12 flex flex-wrap gap-3">
							<a href={FORM_PDF} download className={WHITE}>
								<Download className="h-4 w-4" aria-hidden="true" /> Download Registration Form
							</a>
							<a href="#contact" className={GHOST}>
								Contact Organising Team
							</a>
						</div>
						<p className="mt-6 max-w-[70ch] leading-relaxed text-blue-100">
							There is no online registration. Return the completed documents and payment proof to LBEF Event Club at LBEF
							College, Maitidevi. The fee is non-refundable once your team slot is confirmed.
						</p>
					</div>
				</section>

				<Section id="documents" className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
					<div>
						<Heading mark="submit">What to</Heading>
						<ol className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
							{DOCUMENTS.map((item, i) => (
								<li key={item} className="flex gap-5 py-4 text-lg leading-relaxed">
									<span className="w-5 shrink-0 font-bold text-[#c1272d]" aria-hidden="true">
										{i + 1}
									</span>
									{item}
								</li>
							))}
						</ol>
						<p className="mt-5 leading-relaxed">Also sign the Rules and Regulations sheet and return it with the form.</p>
					</div>
					<div>
						<h3 className="text-2xl font-bold tracking-[-0.015em] text-[#0B1220] lg:mt-2">Official documents</h3>
						<ul className="mt-6 space-y-3">
							{DOWNLOADS.map(({ title, note, href }) => (
								<li key={href}>
									<a href={href} download className={`group flex items-center gap-4 rounded-xl p-5 ring-1 ring-slate-200 transition-colors hover:bg-[#f0f5fc] ${FOCUS}`}>
										<FileText className="h-8 w-8 shrink-0 text-[#c1272d]" strokeWidth={1.6} aria-hidden="true" />
										<span className="flex-1">
											<span className="block text-lg font-semibold leading-snug text-[#0a3f91]">{title}</span>
											{note}
										</span>
										<Download className="h-5 w-5 shrink-0 text-[#0a3f91]" aria-hidden="true" />
									</a>
								</li>
							))}
						</ul>
					</div>
				</Section>

				<Section id="payment" tint className="grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
					<div className="lg:order-2">
						<Heading mark="QR">Payment by</Heading>
						<p className="mt-6 max-w-[58ch] text-lg leading-relaxed">
							The registration fee of <strong className="text-[#0B1220]">Rs. 7,500/- per team</strong> is accepted by QR payment only.
							Confirm your slot with the organising team before you pay.
						</p>
						<Steps items={PAYMENT_STEPS} className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2" />
					</div>
					<div className="mx-auto w-full max-w-[25rem] lg:w-[25rem]">
						<div className="rounded-2xl bg-white p-6 text-center ring-1 ring-slate-200 sm:p-9">
							<img src={paymentQr} alt="Fonepay QR code for LBEF Campus" width={980} height={980} className="w-full [image-rendering:pixelated]" />
							<p className="mt-5 text-2xl font-bold tracking-[-0.02em] text-[#0a3f91]">LBEF Campus</p>
							<p>Fonepay QR, Rs. 7,500/- per team</p>
						</div>
						<p className="mt-5 leading-relaxed">
							<strong className="text-[#0B1220]">On your phone?</strong> Save the QR image, then open it from your gallery in the scan
							screen of your payment app, if your app allows it.
						</p>
						<a href={QR_DOWNLOAD} download className={`mt-4 w-full ${OUTLINE}`}>
							<Download className="h-4 w-4" aria-hidden="true" /> Save QR image
						</a>
					</div>
				</Section>

				<Section id="rules" className="grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
					<div className="lg:sticky lg:top-48 lg:self-start">
						<Heading mark="regulations">Rules and</Heading>
						<p className="mt-5 max-w-[42ch] text-lg leading-relaxed">
							All 25 official rules, grouped by subject. The numbers match the official rules sheet.
						</p>
						<a href={RULES_PDF} download className={`mt-7 ${OUTLINE}`}>
							<Download className="h-4 w-4" aria-hidden="true" /> Download Full Rules
						</a>
						<div className="mt-10 border-t-[3px] border-[#c1272d] pt-4">
							<p>Tournament technical director</p>
							<p className="mt-1 text-xl font-bold text-[#0a3f91]">Rabindra Gupta</p>
							<p className="mt-1 max-w-[34ch] leading-relaxed">Coordinator of Umpires and Scorers, Bagmati Province Cricket Association</p>
						</div>
					</div>
					<div className="space-y-3">
						{RULES.map(({ title, rules }, i) => (
							<details key={title} open={i === 0} className="group rounded-2xl ring-1 ring-slate-200">
								<summary className={`flex list-none items-center justify-between gap-4 rounded-2xl px-5 py-5 text-xl font-semibold text-[#0a3f91] hover:bg-[#f0f5fc] sm:px-7 [&::-webkit-details-marker]:hidden ${FOCUS}`}>
									{title}
									<ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
								</summary>
								<ul className="divide-y divide-slate-100 px-5 pb-4 sm:px-7">
									{rules.map(([number, text]) => (
										<li key={number} className="flex gap-4 py-4 text-lg leading-relaxed">
											<span className="w-8 shrink-0 font-bold tabular-nums text-[#c1272d]">{number}.</span>
											<span>{text}</span>
										</li>
									))}
								</ul>
							</details>
						))}
					</div>
				</Section>

				<section id="venue" className={`${ANCHOR} bg-[#f4f7fc]`}>
					<div className="grid lg:grid-cols-2">
						<CourtArt className="h-64 w-full sm:h-96 lg:h-full lg:min-h-[32rem]" />
						<div className="px-4 py-14 sm:px-6 lg:max-w-[40rem] lg:px-16 lg:py-24">
							<Heading mark="happens">Where the action</Heading>
							<p className="mt-8 flex items-start gap-4">
								<MapPin className="mt-1 h-9 w-9 shrink-0 text-[#c1272d]" strokeWidth={1.75} aria-hidden="true" />
								<span>
									<strong className="block text-3xl font-bold tracking-[-0.025em] text-[#0a3f91]">Royal Sports Park</strong>
									<span className="mt-1 block text-lg">Budhanilkantha, Kathmandu, Nepal</span>
								</span>
							</p>
							<dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#cfdcee] pt-6">
								<div>
									<dt>Match days</dt>
									<dd className="text-xl font-semibold text-[#0B1220]">25–29 January 2027</dd>
								</div>
								<div>
									<dt>Matches start</dt>
									<dd className="text-xl font-semibold text-[#0B1220]">8:00 AM each day</dd>
								</div>
							</dl>
							<p className="mt-6 text-lg leading-relaxed">All teams must report at least one hour before their scheduled match time.</p>
						</div>
					</div>
				</section>

				<Section id="contact">
					<Heading mark="team now">Register your college</Heading>
					<p className="mt-5 max-w-[60ch] text-lg leading-relaxed">Call or message any of the organisers to check that a slot is available.</p>
					<ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
						{CONTACTS.map(({ name, role, phone }) => (
							<li key={phone} className="flex flex-col rounded-2xl p-6 ring-1 ring-slate-200">
								<h3 className="text-xl font-semibold leading-snug text-[#0B1220]">{name}</h3>
								<p className="mt-1 mb-5">{role}</p>
								<a href={`tel:+977${phone}`} aria-label={`Call ${name} on ${phone}`} className={`mt-auto flex items-center gap-3 rounded-lg py-2 text-xl font-bold tabular-nums text-[#0a3f91] hover:underline ${FOCUS}`}>
									<Phone className="h-5 w-5 text-[#c1272d]" aria-hidden="true" /> {phone}
								</a>
								<a
									href={`https://wa.me/977${phone}`}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`Message ${name} on WhatsApp`}
									className={`mt-1 flex items-center gap-3 rounded-lg py-2 font-semibold text-[#0a3f91] hover:underline ${FOCUS}`}
								>
									<MessageCircle className="h-5 w-5 text-[#c1272d]" aria-hidden="true" /> WhatsApp
								</a>
							</li>
						))}
					</ul>
					<p className="mt-8 text-lg leading-relaxed">
						<strong className="text-[#0B1220]">LBEF College</strong>, Maitidevi, Kathmandu.{' '}
						<a href="tel:+97714544356" className={`whitespace-nowrap font-semibold text-[#0a3f91] underline underline-offset-4 ${FOCUS}`}>
							01-4544356
						</a>
					</p>

					<h2 className="mt-20 text-2xl font-bold tracking-[-0.015em] text-[#0B1220] md:text-3xl">Organisers and partners</h2>
					<ul className="mt-6 grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
						{PARTNERS.map(({ role, name, logo, width, height }) => (
							<li key={name} className="px-6 py-8 text-center">
								<p>{role}</p>
								<img src={logo} alt={`${name} logo`} width={width} height={height} loading="lazy" className="mx-auto mt-5 h-24 w-auto object-contain" />
								<p className="mt-5 text-lg font-semibold text-[#0a3f91]">{name}</p>
							</li>
						))}
					</ul>
				</Section>

				{/* last call */}
				<section className="grid bg-[#c1272d] text-white lg:grid-cols-2">
					<div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:ml-auto lg:w-full lg:max-w-[40rem] lg:px-8 lg:py-20">
						<h2 className="text-4xl font-black leading-[1.05] tracking-[-0.035em] md:text-6xl">
							<span className="block">Your College.</span> <span className="block">Your Team.</span> <span className="block">Your Moment.</span>
						</h2>
						<p className="mt-5 text-xl italic">Play Together. Compete with Pride.</p>
						<div className="mt-8">
							<a href="#register" className={`${WHITE} focus-visible:ring-offset-[#c1272d]`}>
								Register Your College Team <ArrowRight className="h-4 w-4" aria-hidden="true" />
							</a>
						</div>
					</div>
					<figure className="relative">
						<img
							src={teamsPhoto}
							srcSet={`${teamsPhotoSmall} 480w, ${teamsPhoto} 900w`}
							sizes="(min-width: 1024px) 50vw, 100vw"
							alt="Two student basketball teams in yellow and red bibs, arms around each other, at an LBEF sports event"
							width={900}
							height={675}
							loading="lazy"
							className="h-full w-full object-cover lg:absolute lg:inset-0"
						/>
						<figcaption className="absolute bottom-0 left-0 bg-white px-4 py-2 text-sm text-slate-700">LBEF basketball</figcaption>
					</figure>
				</section>
			</div>
		</>
	);
};

export default LbefCup;
