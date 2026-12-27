import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
	Monitor,
	HeartPulse,
	Briefcase,
	Cog,
	Brain,
	Network,
	Wrench,
	Eye,
	MessageSquareText,
	BarChart3,
	Cpu,
	Users,
	CheckCircle,
	Server,
	Gpu,
	Router,
	Database,
	FlaskConical,
	Package,
	Lightbulb,
	Search,
	Sparkles,
	ExternalLink,
	MapPin,
} from 'lucide-react';
import Seo from '../../../context/seo';
import { APP_URL } from '../../../constants';
import { ButterflyTitle } from '../../../components/FlyingButterfly';
import { Rack, UNITS, type Unit } from './Rack';

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const DISCIPLINES = [
	{
		icon: Monitor,
		title: 'Computer Science & IT',
		text: 'AI applications, machine learning, software development and automation.',
	},
	{
		icon: HeartPulse,
		title: 'Healthcare',
		text: 'Medical image analysis, health data analysis and AI-assisted diagnosis research.',
	},
	{
		icon: Briefcase,
		title: 'Business & Management',
		text: 'Predictive analytics, customer insights and business process automation.',
	},
	{
		icon: Cog,
		title: 'Engineering',
		text: 'Intelligent systems, robotics, automation and computer vision.',
	},
];

const CAPABILITIES = [
	{ icon: Brain, title: 'AI and Machine Learning', text: 'Understand data, train models and make predictions.' },
	{ icon: Network, title: 'Deep Learning', text: 'Experiment with neural networks and complex AI models.' },
	{ icon: Wrench, title: 'AI Model Development', text: 'Build, test and improve AI applications.' },
	{ icon: Eye, title: 'Computer Vision', text: 'Analyse and interpret images and videos using AI technologies.' },
	{
		icon: MessageSquareText,
		title: 'Natural Language Processing (NLP)',
		text: 'Enable computers to understand, process and generate human language.',
	},
	{
		icon: BarChart3,
		title: 'Data Analytics',
		text: 'Analyse datasets to identify patterns, generate insights and support informed decisions.',
	},
	{ icon: Cpu, title: 'Edge AI', text: 'Explore how AI models can run on different computing platforms.' },
	{
		icon: Users,
		title: 'Collaborative Computing',
		text: 'Use shared computing resources to support larger workloads and collaborative experiments.',
	},
];

const LBEF_OUTCOMES = [
	'Work with AI computing infrastructure.',
	'Learn and experiment with industry-relevant AI software.',
	'Develop and test Machine Learning and Deep Learning models.',
	'Explore AI applications across different disciplines.',
	'Turn academic knowledge into practical projects.',
];

const KEY_INFRA = [
	{ icon: Gpu, label: 'Dedicated GPU Computing Node' },
	{ icon: Server, label: 'Dual-Socket Server Architecture' },
	{ icon: Database, label: 'Master Node for Login and Storage' },
	{ icon: Router, label: 'High-Speed Computing Network' },
	{ icon: FlaskConical, label: 'AI Development and Experimentation Environment' },
	{ icon: Package, label: 'Intel AI Software and Development Tools' },
];

const SERVER_NODES: { title: string; note: string; specs: [string, string][] }[] = [
	{
		title: 'Compute Node',
		note: '2U rackmount server for AI training and experimentation',
		specs: [
			['Processor', 'Dual Intel® Xeon® 6530P (2.3 GHz)'],
			['CPU Cores', '32 cores / 64 threads per processor'],
			['Cache', '144 MB per processor'],
			['Memory', '256 GB DDR5 ECC (8 × 32 GB)'],
			['Storage', '960 GB NVMe M.2 + 480 GB NVMe M.2'],
			['GPU', 'NVIDIA RTX PRO 4000 Blackwell – 24 GB'],
			['Network', '2 × 10GbE + 4 × 1GbE RJ45 ports'],
			['Power Supply', '1600W 80+ Titanium'],
		],
	},
	{
		title: 'Master Node',
		note: '1U rackmount login and storage server',
		specs: [
			['Processor', 'Dual Intel® Xeon® 6505P (2.2 GHz)'],
			['CPU Cores', '12 cores / 24 threads per processor'],
			['Cache', '48 MB per processor'],
			['Memory', '128 GB DDR5 ECC (4 × 32 GB)'],
			['Storage', '480 GB NVMe M.2 + 1.92 TB SATA SSD'],
			['Network', '2 × 10GbE + 4 × 1GbE RJ45 ports'],
			['Power Supply', '2000W 80+ Titanium'],
		],
	},
];

const NETWORKING = [
	'16-Port Unmanaged Gigabit Ethernet Switch',
	'Network Patch Cables',
	'Power Cables',
	'Server Rack and Accessories',
];

const SOFTWARE: [string, string][] = [
	['Ubuntu* 22.04 LTS', 'Stable Linux distribution for AI workloads.'],
	['Intel® oneAPI Base Toolkit', 'Cross-platform toolkit for optimised performance across Intel® hardware.'],
	['Intel® AI Tools', 'Accelerates data science workflows and AI model training.'],
	['Intel® Extension for Scikit-learn*', 'Accelerates classical machine learning algorithms on Intel® CPUs.'],
	['Intel® Extension for PyTorch* (IPEX)', 'Optimises PyTorch* performance on Intel® hardware.'],
	['Intel® Distribution of OpenVINO™ Toolkit', 'Accelerates AI inference, especially for edge deployment.'],
	['Intel® Deep Learning Boost (VNNI)', 'Enhances deep learning workloads on Intel® processors.'],
	['Intel® Distribution of OpenCL™', 'Framework for cross-platform programming on CPUs, GPUs and FPGAs.'],
	['TensorFlow* with Intel® Optimization', 'Performance-enhanced TensorFlow* for Intel® hardware.'],
];

const GAINS = [
	{ icon: Brain, label: 'Technical Understanding' },
	{ icon: FlaskConical, label: 'Practical AI Exposure' },
	{ icon: BarChart3, label: 'Analytical and Problem-Solving Skills' },
	{ icon: Lightbulb, label: 'Creative Thinking' },
	{ icon: Search, label: 'Research and Experimentation' },
	{ icon: Users, label: 'Collaborative Learning' },
	{ icon: Sparkles, label: 'Awareness of Emerging Technologies' },
];


/** the software, as the layers it stacks in: the OS at the bottom, the frameworks students write against on top */
const STACK: { layer: string; names: string[] }[] = [
	{ layer: 'Frameworks you write code in', names: ['TensorFlow* with Intel® Optimization', 'Intel® Extension for PyTorch* (IPEX)', 'Intel® Extension for Scikit-learn*'] },
	{ layer: 'Inference and deployment', names: ['Intel® Distribution of OpenVINO™ Toolkit'] },
	{ layer: 'Toolkits and acceleration', names: ['Intel® oneAPI Base Toolkit', 'Intel® AI Tools', 'Intel® Deep Learning Boost (VNNI)', 'Intel® Distribution of OpenCL™'] },
	{ layer: 'Operating system', names: ['Ubuntu* 22.04 LTS'] },
];
const SOFTWARE_TEXT = Object.fromEntries(SOFTWARE);


const NAV = [
	['overview', 'Overview'],
	['disciplines', 'Who it is for'],
	['capabilities', 'What you can do'],
	['hardware', 'Hardware'],
	['software', 'Software'],
	['partner', 'Partner'],
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

const H2 = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
	<div className="mb-8 max-w-[60ch]">
		<h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.02em] text-[#0a1730] md:text-[2.25rem]">{children}</h2>
		{sub && <p className="mt-3 text-[1.05rem] leading-relaxed text-slate-600">{sub}</p>}
	</div>
);

const Block = ({ id, children, tone = 'paper' }: { id?: string; children: React.ReactNode; tone?: 'paper' | 'white' }) => (
	<section id={id} className={`scroll-mt-24 py-16 md:py-20 ${tone === 'white' ? 'bg-white' : 'bg-[#f3f6fa]'}`}>
		<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
	</section>
);

const Check = ({ items }: { items: string[] }) => (
	<ul className="space-y-3">
		{items.map((item) => (
			<li key={item} className="flex gap-3 text-slate-700">
				<CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0071c5]" />
				<span>{item}</span>
			</li>
		))}
	</ul>
);

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const IntelAiLab = () => {
	const [unit, setUnit] = useState<Unit>('Compute Node');
	const [tool, setTool] = useState(STACK[0].names[1]);
	const node = SERVER_NODES.find((n) => n.title === unit);
	const { hash } = useLocation();
	// links like /intel-unnati-ai-lab#software open at that part of the page
	useEffect(() => {
		if (!hash) return;
		const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 100);
		return () => clearTimeout(t);
	}, [hash]);

	return (
		<>
			<Seo
				title="Intel® Unnati Multidisciplinary AI Lab | LBEF College Nepal"
				description="The Intel® Unnati Multidisciplinary AI Lab at LBEF College gives students and faculty hands-on access to AI computing infrastructure, Intel AI software and tools to build Machine Learning, Deep Learning and Computer Vision projects."
				url={`${APP_URL}/intel-unnati-ai-lab`}
			/>

			{/* hero: the lab is its hardware, so the hardware leads */}
			<header className="relative overflow-hidden bg-[#0a1730] text-white">
				<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_30%,rgba(0,113,197,.35),transparent)]" />
				<div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:px-8">
					<div>
						<h1 className="text-[2.4rem] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[3.2rem] lg:text-[3.6rem]">
							<ButterflyTitle>Intel® Unnati Multidisciplinary AI Lab</ButterflyTitle>
						</h1>
						<p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-300">
							A lab where students can learn how AI works, build AI models, experiment with data and develop
							technology-based solutions, not just study AI theory.
						</p>
						<p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400">
							<MapPin className="h-4 w-4" /> LBEF College, Maitidevi, Kathmandu
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<a href="#hardware" className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0a1730] hover:bg-sky-50">See the hardware</a>
							<a href="#software" className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">See the software</a>
						</div>
					</div>
					<div className="mx-auto w-full max-w-md">
						<Rack />
						<p className="mt-3 text-center text-xs text-slate-400">The lab's rack, drawn to rack units.</p>
					</div>
				</div>
				{/* the numbers that matter, under the fold line */}
				<dl className="relative border-t border-white/10">
					<div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 sm:px-6 md:grid-cols-4 lg:px-8">
						{[
							['30 users', 'learning environment'],
							['2 × Xeon® 6', 'processors in each server'],
							['24 GB GPU', 'NVIDIA RTX PRO 4000 Blackwell'],
							['256 GB', 'DDR5 ECC memory for training'],
						].map(([big, small]) => (
							<div key={big} className="py-6 pr-4">
								<dt className="sr-only">{small}</dt>
								<dd>
									<span className="block text-xl font-semibold text-white">{big}</span>
									<span className="text-sm text-slate-400">{small}</span>
								</dd>
							</div>
						))}
					</div>
				</dl>
			</header>

			{/* in-page navigation */}
			<nav aria-label="On this page" className="border-b border-slate-200 bg-white">
				<div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8">
					{NAV.map(([id, label]) => (
						<a key={id} href={`#${id}`} className="shrink-0 border-b-2 border-transparent py-3.5 text-sm font-medium text-slate-600 hover:border-[#0071c5] hover:text-[#0a1730]">
							{label}
						</a>
					))}
				</div>
			</nav>

			{/* what it is */}
			<Block id="overview" tone="white">
				<div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
					<div>
						<H2>What is the Intel® Unnati AI Lab?</H2>
						<p className="max-w-[64ch] text-[1.1rem] leading-relaxed text-slate-700">
							Intel® Unnati Multidisciplinary AI Lab is an AI-focused learning and computing facility established
							under Intel's Unnati initiative. It is designed to help students and faculty develop practical skills in
							Artificial Intelligence and related emerging technologies through access to computing infrastructure,
							specialised software tools and hands-on learning.
						</p>
					</div>
					<aside className="self-end border-l-4 border-[#0071c5] pl-6">
						<p className="text-[1.05rem] font-semibold text-[#0a1730]">For LBEF, the lab is a place where students can:</p>
						<div className="mt-4">
							<Check items={LBEF_OUTCOMES} />
						</div>
					</aside>
				</div>
			</Block>

			{/* who it is for */}
			<Block id="disciplines">
				<H2 sub="Because AI is not limited to computer science. It can be applied across different academic and professional fields.">
					Why multidisciplinary?
				</H2>
				<div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
					{DISCIPLINES.map(({ icon: Icon, title, text }, i) => (
						<div key={title} className={`grid gap-2 px-6 py-5 md:grid-cols-[18rem_1fr] md:items-center md:gap-8 ${i ? 'border-t border-slate-100' : ''}`}>
							<p className="flex items-center gap-3 font-semibold text-[#0a1730]">
								<Icon className="h-5 w-5 text-[#0071c5]" /> {title}
							</p>
							<p className="text-slate-600">{text}</p>
						</div>
					))}
				</div>
			</Block>

			{/* what you can do */}
			<Block id="capabilities" tone="white">
				<H2 sub="Unlike a regular computer lab, an AI lab provides specialised computing resources and software to support advanced AI development, experimentation and practical learning.">
					More than a regular computer lab
				</H2>
				<dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
					{CAPABILITIES.map(({ icon: Icon, title, text }) => (
						<div key={title}>
							<Icon className="h-6 w-6 text-[#0071c5]" />
							<dt className="mt-3 font-semibold text-[#0a1730]">{title}</dt>
							<dd className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{text}</dd>
						</div>
					))}
				</dl>
				<p className="mt-12 max-w-[70ch] text-slate-600">
					Intel's AI lab learning materials emphasise practical Machine Learning, Deep Learning and model deployment
					using Intel's OpenVINO™ toolkit.
				</p>
			</Block>

			{/* hardware: pick a unit in the rack */}
			<section id="hardware" className="scroll-mt-24 bg-[#0a1730] py-16 text-white md:py-20">
				<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="mb-10 max-w-[60ch]">
						<h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.02em] md:text-[2.25rem]">Computing infrastructure powering AI innovation</h2>
						<p className="mt-3 text-[1.05rem] leading-relaxed text-slate-300">
							The lab follows Intel's AI Builder Lab reference architecture. Select a unit in the rack to see what is
							inside it.
						</p>
					</div>

					<div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
						<div>
							<Rack selected={unit} onSelect={setUnit} />
							<div role="tablist" aria-label="Rack unit" className="mt-5 flex flex-wrap gap-2">
								{UNITS.map((u) => (
									<button key={u} type="button" role="tab" data-snapshot="tab" aria-selected={unit === u} onClick={() => setUnit(u)}
										className={`rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ad1ff] ${unit === u ? 'bg-[#5ad1ff] text-[#0a1730]' : 'bg-white/10 text-white hover:bg-white/15'}`}>
										{u}
									</button>
								))}
							</div>
						</div>

						<div role="tabpanel" aria-live="polite">
							{node ? (
								<>
									<h3 className="text-2xl font-bold">{node.title}</h3>
									<p className="mt-1 text-slate-400">{node.note}</p>
									<dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
										{node.specs.map(([k, v]) => (
											<div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3">
												<dt className="text-slate-400">{k}</dt>
												<dd className={`font-medium ${k === 'GPU' ? 'text-[#3ddc97]' : ''}`}>{v}</dd>
											</div>
										))}
									</dl>
									{unit === 'Compute Node' && (
										<p className="mt-5 flex gap-3 text-sm leading-relaxed text-slate-300">
											<Gpu className="h-5 w-5 shrink-0 text-[#3ddc97]" />
											The NVIDIA RTX PRO 4000 Blackwell is installed in addition to the server configuration, with
											24 GB of GPU memory for model training, computer vision and generative AI work.
										</p>
									)}
								</>
							) : (
								<>
									<h3 className="text-2xl font-bold">Networking and supporting infrastructure</h3>
									<p className="mt-1 text-slate-400">What connects the servers and keeps them running.</p>
									<ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
										{NETWORKING.map((n) => <li key={n} className="py-3">{n}</li>)}
									</ul>
								</>
							)}
						</div>
					</div>

					<div className="mt-14 border-t border-white/10 pt-8">
						<h3 className="font-semibold">Everything in the lab</h3>
						<ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
							{KEY_INFRA.map(({ icon: Icon, label }) => (
								<li key={label} className="flex items-center gap-3 text-slate-300">
									<Icon className="h-5 w-5 shrink-0 text-[#5ad1ff]" /> {label}
								</li>
							))}
						</ul>
						<Link to="/infrastructure" className="mt-8 inline-block text-sm font-semibold text-[#5ad1ff] underline-offset-4 hover:underline">
							Explore LBEF's campus infrastructure
						</Link>
					</div>
				</div>
			</section>

			{/* software: the stack */}
			<Block id="software" tone="white">
				<H2 sub="Each layer builds on the one below it. Select a tool to see what it does.">The lab's software environment</H2>
				<div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
					<div className="space-y-2">
						{STACK.map(({ layer, names }, i) => (
							<div key={layer} className="rounded-xl p-4" style={{ backgroundColor: `color-mix(in srgb, #0071c5 ${16 - i * 4}%, white)` }}>
								<p className="text-sm font-medium text-slate-500">{layer}</p>
								<div className="mt-2.5 flex flex-wrap gap-2">
									{names.map((n) => (
										<button key={n} type="button" aria-pressed={tool === n} onClick={() => setTool(n)}
											className={`rounded-lg px-3 py-1.5 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071c5] ${tool === n ? 'bg-[#0a1730] text-white' : 'bg-white text-[#0a1730] ring-1 ring-slate-200 hover:ring-slate-300'}`}>
											{n}
										</button>
									))}
								</div>
							</div>
						))}
					</div>
					<div className="self-start rounded-2xl bg-[#f3f6fa] p-6 lg:sticky lg:top-32" aria-live="polite">
						<Package className="h-6 w-6 text-[#0071c5]" />
						<p className="mt-3 text-lg font-semibold text-[#0a1730]">{tool}</p>
						<p className="mt-2 leading-relaxed text-slate-600">{SOFTWARE_TEXT[tool]}</p>
					</div>
				</div>
			</Block>

			{/* what students gain */}
			<Block>
				<H2 sub="The lab aims to help students develop the knowledge and practical understanding needed to explore emerging technologies.">
					Building skills for an AI-driven future
				</H2>
				<ul className="flex flex-wrap gap-x-8 gap-y-4">
					{GAINS.map(({ icon: Icon, label }) => (
						<li key={label} className="flex items-center gap-2.5 text-[1.05rem] font-medium text-[#0a1730]">
							<Icon className="h-5 w-5 text-[#0071c5]" /> {label}
						</li>
					))}
				</ul>
			</Block>

			{/* partner and commitment */}
			<Block id="partner" tone="white">
				<div className="grid gap-12 lg:grid-cols-2">
					<div>
						<p className="text-sm font-medium text-slate-500">Technology collaboration partner</p>
						<h2 className="mt-1 text-2xl font-bold text-[#0a1730]">EdGate Technologies Pvt. Ltd.</h2>
						<div className="mt-4 max-w-[60ch] space-y-3 leading-relaxed text-slate-700">
							<p>The Intel® Unnati Multidisciplinary AI Lab at LBEF has been established in collaboration with EdGate Technologies Pvt. Ltd.</p>
							<p>EdGate Technologies brings technology development and training expertise in areas including ARM, VLSI and Digital Signal Processing (DSP).</p>
							<p>This collaboration aims to strengthen technology-focused learning, practical exploration and innovation by connecting academic education with industry-oriented technology expertise.</p>
						</div>
						<a href="https://edgate.in/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0071c5] hover:underline">
							Visit EdGate Technologies <ExternalLink className="h-4 w-4" />
						</a>
					</div>
					<div className="rounded-2xl bg-[#0a1730] p-8 text-white">
						<h2 className="text-2xl font-bold">Preparing students for a technology-driven world</h2>
						<div className="mt-4 space-y-3 leading-relaxed text-slate-300">
							<p>At LBEF, we believe that education must evolve alongside technological advancements.</p>
							<p>The Intel® Unnati Multidisciplinary AI Lab reflects LBEF's commitment to strengthening practical learning, encouraging innovation and providing opportunities to explore emerging technologies.</p>
							<p>By bringing together technology, knowledge and creativity, LBEF aims to prepare students to understand and contribute to an increasingly AI-driven world.</p>
						</div>
					</div>
				</div>
			</Block>
		</>
	);
};

export default IntelAiLab;
