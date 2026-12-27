import type React from 'react';

/** The lab's real rack, drawn to rack units: a 1U master node, a 2U compute node with a GPU, a switch.
 * Used on the AI lab page (where its units can be selected) and on the home page. */

export const UNITS = ['Compute Node', 'Master Node', 'Network'] as const;
export type Unit = (typeof UNITS)[number];

const U = 26; // px per rack unit in the drawing

/** a server face: vents, drive bays and status lights */
const Face = ({ y, units, label, selected, onSelect, lights, gpu }: {
	y: number; units: number; label: string; selected?: boolean; onSelect?: () => void; lights: number; gpu?: boolean;
}) => {
	const h = units * U - 3;
	return (
		<g
			transform={`translate(30 ${y})`}
			className={onSelect ? 'cursor-pointer focus:outline-none' : undefined}
			onClick={onSelect}
			onKeyDown={onSelect ? (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } } : undefined}
			tabIndex={onSelect ? 0 : undefined}
			role={onSelect ? 'button' : undefined}
			aria-pressed={onSelect ? !!selected : undefined}
			aria-label={onSelect ? `Show the ${label} specifications` : undefined}
		>
			<rect width="260" height={h} rx="3" fill={selected ? '#1d3a66' : '#16294a'} stroke={selected ? '#5ad1ff' : '#2b416a'} strokeWidth={selected ? 1.5 : 1} />
			{/* vents */}
			{Array.from({ length: 9 }, (_, i) => (
				<rect key={i} x={12 + i * 6} y={6} width="2.5" height={h - 12} rx="1" fill="#0b1830" />
			))}
			{/* drive bays */}
			{Array.from({ length: units === 2 ? 8 : 4 }, (_, i) => (
				<rect key={i} x={80 + (i % 4) * 34} y={units === 2 ? 7 + Math.floor(i / 4) * 22 : 7} width="30" height={units === 2 ? 18 : h - 14} rx="2" fill="#203a63" stroke="#2f4d7c" strokeWidth=".6" />
			))}
			{gpu && <rect x="80" y={h - 9} width="132" height="4" rx="2" fill="#3ddc97" opacity=".85" />}
			{/* status lights */}
			{Array.from({ length: lights }, (_, i) => (
				<circle key={i} cx={232 + (i % 3) * 8} cy={10 + Math.floor(i / 3) * 9} r="2.2" fill={i % 4 === 3 ? '#ffb547' : '#5ad1ff'}
					className="rack-led" style={{ animationDelay: `${(i * 0.37) % 2}s` }} />
			))}
			<text x="-8" y={h / 2 + 4} textAnchor="end" className="fill-slate-400 text-[10px]" fontFamily="inherit">{units}U</text>
		</g>
	);
};

export const Rack = ({ selected, onSelect }: { selected?: Unit; onSelect?: (u: Unit) => void }) => (
	<svg viewBox="0 0 320 196" className="h-auto w-full" role="img" aria-label="The lab's server rack: a 1U master node, a 2U compute node with a GPU, and a network switch">
		{/* rails */}
		<rect x="22" y="8" width="276" height="180" rx="6" fill="#0d1d38" stroke="#24395f" />
		{Array.from({ length: 7 }, (_, i) => (
			<g key={i}>
				<circle cx="26" cy={22 + i * U} r="1.4" fill="#33507f" />
				<circle cx="294" cy={22 + i * U} r="1.4" fill="#33507f" />
			</g>
		))}
		<Face y={16} units={1} label="Master Node" lights={3} selected={selected === 'Master Node'} onSelect={onSelect && (() => onSelect('Master Node'))} />
		<Face y={16 + U} units={2} label="Compute Node" lights={6} gpu selected={selected === 'Compute Node'} onSelect={onSelect && (() => onSelect('Compute Node'))} />
		{/* switch */}
		<g transform={`translate(30 ${16 + 3 * U + 8})`} className={onSelect ? 'cursor-pointer' : undefined} onClick={onSelect && (() => onSelect('Network'))}
			tabIndex={onSelect ? 0 : undefined} role={onSelect ? 'button' : undefined} aria-label={onSelect ? 'Show the networking equipment' : undefined}
			onKeyDown={onSelect ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect('Network'); } } : undefined}>
			<rect width="260" height={U - 3} rx="3" fill={selected === 'Network' ? '#1d3a66' : '#16294a'} stroke={selected === 'Network' ? '#5ad1ff' : '#2b416a'} strokeWidth={selected === 'Network' ? 1.5 : 1} />
			{Array.from({ length: 16 }, (_, i) => (
				<g key={i}>
					<rect x={70 + (i % 8) * 18} y={i < 8 ? 4 : 12.5} width="13" height="7" rx="1" fill="#0b1830" stroke="#33507f" strokeWidth=".6" />
					{i % 3 !== 2 && <circle cx={70 + (i % 8) * 18 + 3} cy={i < 8 ? 5.6 : 14.1} r=".9" fill="#3ddc97" className="rack-led" style={{ animationDelay: `${(i * 0.23) % 1.6}s` }} />}
				</g>
			))}
			<text x="14" y="15" className="fill-slate-400 text-[8px]" fontFamily="inherit">16-port GbE</text>
		</g>
		{/* patch cables */}
		<path d="M110 125 C110 140, 150 138, 160 152 M150 125 C150 142, 200 140, 210 152 M190 125 C190 140, 120 142, 120 152" stroke="#2aa7e8" strokeWidth="1.6" fill="none" opacity=".55" />
		<rect x="30" y="152" width="260" height="23" rx="3" fill="#13254a" stroke="#2b416a" />
		<text x="160" y="167" textAnchor="middle" className="fill-slate-500 text-[8px]" fontFamily="inherit">power and patch panel</text>
	</svg>
);

