import { FACETS, HEIGHT, JOINTS, SUMMIT, WIDTH } from './ridge';

/** Decorative hero drawing; see ridge.ts. */
const Ridge = ({ className }: { className?: string }) => (
	<svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMaxYMax slice" className={className} aria-hidden="true">
		<style>{`
			@keyframes niti-build { from { opacity: 0; } to { opacity: 1; } }
			.niti-facet { animation: niti-build .7s ease-out backwards; }
			@media (prefers-reduced-motion: reduce) { .niti-facet { animation: none; } }
		`}</style>
		{FACETS.map((f) => (
			<polygon
				key={f.points}
				className="niti-facet"
				style={{ animationDelay: `${f.delay}ms` }}
				points={f.points}
				fill={f.fill}
				fillOpacity={f.solid}
				stroke="#a9c6f2"
				strokeOpacity={f.line}
				strokeWidth={1}
				strokeLinejoin="round"
			/>
		))}
		{JOINTS.map(([x, y]) => (
			<circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill="#cfe0f8" fillOpacity={0.75 - (x / WIDTH) * 1.1} />
		))}
		<path d={`M${SUMMIT.x} ${SUMMIT.y}v-34`} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
		<path d={`M${SUMMIT.x + 1} ${SUMMIT.y - 34}l26 8-26 8z`} fill="#e0333a" />
	</svg>
);

export default Ridge;
