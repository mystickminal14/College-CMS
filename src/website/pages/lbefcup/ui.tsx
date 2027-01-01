import type { ReactNode } from 'react';
import underline from '../../../assets/decoration.webp';
import { ANCHOR, WRAP } from './styles';

/** Section heading with the brush underline used across the website. */
export const Heading = ({ children, mark, light }: { children?: ReactNode; mark: string; light?: boolean }) => (
	<h2 className={`text-3xl font-bold leading-tight tracking-[-0.02em] text-balance md:text-[2.6rem] ${light ? 'text-white' : 'text-[#0B1220]'}`}>
		{children}{' '}
		<span className={`relative inline-block ${light ? '' : 'text-[#0a3f91]'}`}>
			{mark}
			{!light && <img src={underline} alt="" aria-hidden="true" className="absolute -bottom-1 left-0 h-2 w-full" />}
		</span>
	</h2>
);

export const Section = ({ id, tint, className = '', children }: { id: string; tint?: boolean; className?: string; children: ReactNode }) => (
	<section id={id} className={`${ANCHOR} py-16 lg:py-24 ${tint ? 'bg-[#f4f7fc]' : ''}`}>
		<div className={`${WRAP} ${className}`}>{children}</div>
	</section>
);

/** Numbered steps: the number matters here because the order does. */
export const Steps = ({ items, light, className = '' }: { items: { title: string; text: string }[]; light?: boolean; className?: string }) => (
	<ol className={className}>
		{items.map(({ title, text }, i) => (
			<li key={title} className="flex gap-4">
				<span
					className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${light ? 'bg-white text-[#0a3f91]' : 'bg-[#c1272d] text-white'}`}
					aria-hidden="true"
				>
					{i + 1}
				</span>
				<div>
					<h3 className={`pt-1.5 text-lg font-semibold leading-snug ${light ? 'text-white' : 'text-[#0B1220]'}`}>{title}</h3>
					<p className={`mt-1 leading-relaxed ${light ? 'text-blue-100' : ''}`}>{text}</p>
				</div>
			</li>
		))}
	</ol>
);
