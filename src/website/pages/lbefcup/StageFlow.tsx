import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { STAGES } from './data';

/** The road from 24 teams to one: a dot per team, and those that go through turn red as the row scrolls into view. */
const StageFlow = () => {
	const ref = useRef<HTMLOListElement>(null);
	const seen = useInView(ref, { once: true, amount: 0.4 });

	return (
		<ol ref={ref} className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
			{STAGES.map((stage, s) => {
				const final = s === STAGES.length - 1;
				return (
					<li key={stage.name} className={`flex flex-col rounded-2xl p-6 ${final ? 'bg-[#0a3f91] text-white' : 'bg-white ring-1 ring-slate-200'}`}>
						<div className="flex flex-wrap xl:min-h-[4.6rem] content-start items-start gap-2.5" aria-hidden="true">
							{Array.from({ length: stage.groups }, (_, g) => (
								<span key={g} className={`flex gap-1.5 rounded-full p-2 ${final ? 'bg-white/15' : 'bg-[#eaf1fb]'}`}>
									{Array.from({ length: stage.teams }, (_, t) => {
										const through = (t + g) % stage.teams < stage.through;
										return (
											<span
												key={t}
												className={`h-4 w-4 rounded-full transition-colors duration-500 motion-reduce:transition-none ${through && seen ? 'bg-[#d9333a]' : final ? 'bg-white' : 'bg-[#9db9e2]'} ${final && through && seen ? 'ring-2 ring-white' : ''}`}
												style={{ transitionDelay: `${s * 450 + g * 70}ms` }}
											/>
										);
									})}
								</span>
							))}
						</div>
						<h3 className={`mt-4 text-xl font-bold tracking-[-0.015em] ${final ? '' : 'text-[#0B1220]'}`}>{stage.name}</h3>
						<p className={`mt-1 font-medium ${final ? 'text-blue-100' : 'text-[#0a3f91]'}`}>{stage.setup}</p>
						<p className={`mt-3 mb-5 leading-relaxed ${final ? 'text-blue-100' : ''}`}>{stage.rule}</p>
						<p className={`mt-auto flex items-baseline justify-between gap-3 border-t pt-4 ${final ? 'border-white/25' : 'border-slate-200'}`}>
							<span>
								<strong className={`text-3xl font-bold tracking-[-0.02em] ${final ? '' : 'text-[#0a3f91]'}`}>{stage.matches}</strong>{' '}
								{stage.matches === 1 ? 'match' : 'matches'}
							</span>
							<span className="whitespace-nowrap">{stage.day}</span>
						</p>
					</li>
				);
			})}
		</ol>
	);
};

export default StageFlow;
