import { ArrowRight, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import underline from '../../../assets/decoration.webp';
import butterfly from '../../../assets/evolve-scholarship/butterfly.webp';
import { track } from '../campaign/track';
import { EDUSANJAL_APPLY_URL } from './data';
import { ANCHOR, FOCUS, RED, WRAP } from './styles';

/** Section heading with the brush underline used across the website. */
export const Heading = ({ children, mark }: { children?: ReactNode; mark: string }) => (
	<h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-balance text-[#171717] md:text-[2.6rem]">
		{children}{' '}
		<span className="relative inline-block text-[#1B5FAA]">
			{mark}
			<img src={underline} alt="" aria-hidden="true" className="absolute -bottom-1 left-0 h-2 w-full" />
		</span>
	</h2>
);

export const Section = ({ id, tint, className = '', children }: { id: string; tint?: boolean; className?: string; children: ReactNode }) => (
	<section id={id} className={`${ANCHOR} py-16 lg:py-24 ${tint ? 'bg-[#EEF4FC]' : ''}`}>
		<div className={`${WRAP} ${className}`}>{children}</div>
	</section>
);

/** The campaign butterfly. Decorative: the words beside it carry the meaning. */
export const Butterfly = ({ className = '' }: { className?: string }) => (
	<img src={butterfly} alt="" aria-hidden="true" width={274} height={277} className={`evolve-butterfly ${className}`} />
);

/** Circuit lines in the style of the campaign artwork. */
export const Traces = ({ className = '' }: { className?: string }) => (
	<svg viewBox="0 0 600 300" fill="none" stroke="currentColor" strokeWidth="1.5" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
		<path d="M6 40h170l42 42h150l36 36h196M90 200h140l52-52h120l40 40h158M210 284l34-34h170l44-44h142" />
		<circle cx="6" cy="40" r="5" />
		<circle cx="90" cy="200" r="5" />
		<circle cx="210" cy="284" r="5" />
	</svg>
);

/** Goes to Edusanjal when its address is set, otherwise to the steps on this page, and to the contacts after the deadline. */
export const ApplyLink = ({ closed, position, className = RED, children }: { closed: boolean; position: string; className?: string; children?: ReactNode }) => {
	const external = !closed && EDUSANJAL_APPLY_URL !== '';
	return (
		<a
			href={closed ? '#contact' : EDUSANJAL_APPLY_URL || '#apply'}
			{...(external && { target: '_blank', rel: 'noopener noreferrer' })}
			onClick={() => track('evolve_scholarship_apply_click', { position })}
			className={className}
		>
			{children ?? (
				<>
					{closed ? 'Ask About Admission' : 'Apply Free Now'} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
					{external && <span className="sr-only">(opens Edusanjal in a new tab)</span>}
				</>
			)}
		</a>
	);
};

export const Accordion = ({ items, open, numbered }: { items: { title: string; text: string }[]; open?: boolean; numbered?: boolean }) => (
	<div className="divide-y divide-[#CFDEF1] border-y border-[#CFDEF1]">
		{items.map(({ title, text }, i) => (
			<details key={title} open={open} className="group">
				<summary className={`flex list-none items-center gap-4 rounded-lg py-5 text-lg font-semibold text-[#171717] hover:text-[#1B5FAA] [&::-webkit-details-marker]:hidden ${FOCUS}`}>
					{numbered && <span className="w-6 shrink-0 tabular-nums text-[#E31B23]">{i + 1}.</span>}
					<span className="flex-1">{title}</span>
					<ChevronDown className="h-5 w-5 shrink-0 text-[#1B5FAA] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
				</summary>
				<p className={`max-w-[65ch] pb-6 text-lg leading-relaxed ${numbered ? 'pl-10' : ''}`}>{text}</p>
			</details>
		))}
	</div>
);
