import { useId } from 'react';

/** Netting, as around a cricsal court. */
const Net = ({ id, size = 34, color }: { id: string; size?: number; color: string }) => (
	<pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
		<path d={`M0 0L${size} ${size}M${size} 0L0 ${size}`} stroke={color} strokeWidth={1.4} fill="none" />
	</pattern>
);

/** Hero picture: a ball breaking the wicket. Stands on the bottom edge of its box. */
export const BowledArt = ({ className = '' }: { className?: string }) => {
	const id = useId();
	return (
		<svg viewBox="0 0 800 620" preserveAspectRatio="xMaxYMax meet" className={className} aria-hidden="true">
			<defs>
				<Net id={`${id}net`} color="#d5e1f3" />
				<linearGradient id={`${id}fade`} x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stopColor="#fff" stopOpacity="0" />
					<stop offset="0.55" stopColor="#fff" />
				</linearGradient>
				<mask id={`${id}mask`}>
					<rect width="800" height="620" fill={`url(#${id}fade)`} />
				</mask>
				<clipPath id={`${id}ball`}>
					<circle cx="560" cy="374" r="230" />
				</clipPath>
			</defs>
			<rect width="800" height="620" fill={`url(#${id}net)`} mask={`url(#${id}mask)`} />

			{/* wicket: angles are where the stumps end up; --upright brings them back to vertical */}
			<g fill="#0a3f91">
				{[
					{ x: 150, tilt: -17 },
					{ x: 208, tilt: -10 },
					{ x: 266, tilt: -4 },
				].map(({ x, tilt }) => (
					<g key={x} transform={`rotate(${tilt} ${x + 11} 620)`}>
						<path
							className="cup-stump"
							style={{ '--upright': `${-tilt}deg` } as React.CSSProperties}
							d={`M${x} 620V268q0-9 7-9 0 8 4 8t4-8q7 0 7 9V620z`}
						/>
					</g>
				))}
				<g transform="rotate(-38 96 196)">
					<path className="cup-bail" style={{ '--seat': '20px, 95px', '--level': '38deg' } as React.CSSProperties} d="M58 193h14q24-9 48 0h14v7h-14q-24 9-48 0H58z" />
				</g>
				<g transform="rotate(24 224 132)">
					<path className="cup-bail" style={{ '--seat': '60px, 105px', '--level': '-24deg' } as React.CSSProperties} d="M186 129h14q24-9 48 0h14v7h-14q-24 9-48 0h-14z" />
				</g>
			</g>

			<g className="cup-ball">
				<g clipPath={`url(#${id}ball)`}>
					<circle cx="560" cy="374" r="230" fill="#c1272d" />
					<g className="cup-ball-spin">
						{/* keeps the spinning group centred on the ball */}
						<circle cx="560" cy="374" r="230" fill="none" />
						<g fill="none" stroke="#fff" transform="rotate(-18 560 374)">
							<circle cx="820" cy="374" r="270" strokeWidth="5" />
							<circle cx="820" cy="374" r="288" strokeWidth="19" strokeDasharray="6 15" />
							<circle cx="820" cy="374" r="252" strokeWidth="19" strokeDasharray="5.25 13.1" />
						</g>
					</g>
					{/* shaded underside */}
					<path d="M330 374a230 230 0 0 0 460 0 262 262 0 0 1-460 0z" fill="#8f1a20" fillOpacity="0.45" />
				</g>
			</g>
		</svg>
	);
};

/** A netted court seen from behind the bowler. A drawing, not the actual venue. */
export const CourtArt = ({ className = '' }: { className?: string }) => {
	const id = useId();
	return (
		<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Drawing of a netted cricsal court with a wicket at the far end">
			<defs>
				<Net id={`${id}net`} size={26} color="#9db9e2" />
				<Net id={`${id}far`} size={14} color="#b9cdeb" />
			</defs>
			<rect width="800" height="560" fill="#e4edf9" />
			<path d="M0 0h800L560 130H240z" fill="#d3e0f3" />
			<path d="M0 0h800L560 130H240z" fill={`url(#${id}net)`} />
			<path d="M0 0l240 130v190L0 560zM800 0L560 130v190l240 240z" fill={`url(#${id}net)`} />
			<path d="M240 130h320v190H240z" fill={`url(#${id}far)`} />
			<path d="M240 320h320l240 240H0z" fill="#0a3f91" />
			<path d="M352 320h96l92 240H260z" fill="#2d63b8" />
			<path d="M338 356h124M300 456h200" stroke="#fff" strokeWidth="4" />
			<path d="M240 130v190M560 130v190M240 130h320M0 0l240 130M800 0L560 130M240 320L0 560M560 320l240 240" stroke="#0a3f91" strokeWidth="5" fill="none" />
			<path d="M240 320h320" stroke="#fff" strokeWidth="4" />
			<path d="M384 262h6v72h-6zM397 262h6v72h-6zM410 262h6v72h-6zM383 256h16v5h-16zM401 256h16v5h-16z" fill="#c1272d" />
			<circle cx="478" cy="410" r="17" fill="#c1272d" />
			<path d="M470 395q10 15 2 31" stroke="#fff" strokeWidth="2.5" fill="none" />
		</svg>
	);
};
