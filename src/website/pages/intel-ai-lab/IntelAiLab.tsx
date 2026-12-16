import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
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
	HardDrive,
	Router,
	Database,
	FlaskConical,
	Package,
	Lightbulb,
	Search,
	Sparkles,
	Rocket,
	ExternalLink,
} from 'lucide-react';
import banner from '../../../assets/intel-ai-lab/banner.webp';
import decoration from '../../../assets/decoration.webp';
import { fadeUp } from '../../comp/animation';
import Seo from '../../../context/seo';
import { APP_URL } from '../../../constants';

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
	{ icon: Cpu, label: 'Dedicated GPU Computing Node' },
	{ icon: Server, label: 'Dual-Socket Server Architecture' },
	{ icon: Database, label: 'Login and Storage Server' },
	{ icon: Router, label: 'High-Speed Computing Network' },
	{ icon: FlaskConical, label: 'AI Development and Experimentation Environment' },
	{ icon: Package, label: 'Intel AI Software and Development Tools' },
];

const BUILDER_LAB_SPECS: [string, string][] = [
	['Compute Nodes', '3 Nodes'],
	['Processor', 'Dual Intel® Xeon® Gold 5318Y'],
	['CPU Cores', '24 Cores per Processor'],
	['Memory', '256 GB DDR4 ECC per Node'],
	['Storage', '1 TB SSD per Node'],
	['Storage Server', '4-Bay Network Attached Storage (NAS)'],
	['Login Server', 'Intel® Xeon® Silver 4310'],
	['Login Server RAM', '128 GB'],
	['Login Server Storage', '500 GB SSD'],
	['Network', '1Gbps Router and Network Switch'],
];

const DEPLOYMENT = [
	{
		icon: Cpu,
		title: 'GPU Computing Node',
		items: ['2U Dual-Socket Server Solution', '5th Generation Intel® Xeon® Gold 6530 Processor'],
	},
	{
		icon: HardDrive,
		title: 'Login and Storage Server',
		items: ['5th Generation Intel® Xeon® Silver 4510Y Processor'],
	},
	{
		icon: Router,
		title: 'Networking and Supporting Infrastructure',
		items: [
			'16-Port Unmanaged Gigabit Ethernet Switch',
			'Network Patch Cables',
			'Power Cables',
			'Server Rack',
			'Standard Server Accessories',
		],
	},
];

const SOFTWARE = [
	'Ubuntu* Operating System (Version 18.04 in the supplied configuration)',
	'Intel® oneAPI Base Toolkit',
	'Intel® AI Analytics Toolkit',
	'Horovod* + Intel® MPI for distributed Deep Learning training with TensorFlow*',
	'Intel® Extension for PyTorch* (IPEX)',
	'Intel® Distribution of OpenVINO™ Toolkit',
	'JupyterHub and JupyterLab for development and experimentation',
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

const NAV = [
	['overview', 'Overview'],
	['multidisciplinary', 'Multidisciplinary'],
	['capabilities', 'What Makes It Different'],
	['inside-the-lab', 'Inside the Lab'],
	['specifications', 'Specifications'],
	['software', 'Software'],
	['outcomes', 'What Students Gain'],
	['partner', 'Partner'],
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

const SectionHeading = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
	<div className="mb-8">
		<p className="text-sm font-semibold uppercase tracking-wider text-red-600 mb-2">{kicker}</p>
		<h2 className="text-2xl md:text-3xl font-bold text-gray-900">
			<span className="relative inline-block">
				<span className="relative z-10">{title}</span>
				<img src={decoration} alt="" className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-full h-2" />
			</span>
		</h2>
		{sub && <p className="text-gray-600 mt-5 max-w-3xl">{sub}</p>}
	</div>
);

const Section = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
	<motion.section
		id={id}
		variants={fadeUp}
		initial="hidden"
		whileInView="visible"
		viewport={{ once: true, amount: 0.05 }}
		className={`scroll-mt-28 py-12 md:py-16 ${className}`}
	>
		<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">{children}</div>
	</motion.section>
);

const List = ({ items }: { items: string[] }) => (
	<ul className="space-y-2.5 mt-3">
		{items.map((item) => (
			<li key={item} className="flex gap-2 text-gray-700">
				<CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
				<span>{item}</span>
			</li>
		))}
	</ul>
);

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const IntelAiLab = () => (
	<>
		<Seo
			title="Intel® Unnati Multidisciplinary AI Lab | LBEF College Nepal"
			description="The Intel® Unnati Multidisciplinary AI Lab at LBEF College gives students and faculty hands-on access to AI computing infrastructure, Intel AI software and tools to build Machine Learning, Deep Learning and Computer Vision projects."
			url={`${APP_URL}/intel-unnati-ai-lab`}
		/>

		<div className="bg-gray-50">
			{/* Hero banner */}
			<div className="w-full bg-white px-4 sm:px-6 lg:px-8 py-6">
				<img
					src={banner}
					alt="Intel® Unnati Multidisciplinary AI Lab – Where Artificial Intelligence Meets Innovation. LBEF College, Maitidevi, Kathmandu"
					className="w-full max-w-6xl mx-auto h-auto block rounded-xl"
				/>
			</div>

			{/* In-page navigation */}
			<nav className="bg-white border-y border-gray-200">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl flex gap-2 overflow-x-auto py-3">
					{NAV.map(([id, label]) => (
						<a
							key={id}
							href={`#${id}`}
							className="shrink-0 text-sm font-medium text-gray-700 px-3 py-1.5 rounded-full hover:bg-blue-50 hover:text-blue-700 transition"
						>
							{label}
						</a>
					))}
				</div>
			</nav>

			{/* 1. Overview */}
			<Section id="overview">
				<div className="grid md:grid-cols-5 gap-10 items-center">
					<div className="md:col-span-3">
						<SectionHeading kicker="About the lab" title="What is the Intel® Unnati AI Lab?" />
						<p className="text-gray-700 leading-relaxed text-lg">
							Intel® Unnati Multidisciplinary AI Lab is an AI-focused learning and computing facility
							established under Intel's Unnati initiative. It is designed to help students and faculty
							develop practical skills in Artificial Intelligence and related emerging technologies through
							access to computing infrastructure, specialised software tools and hands-on learning.
						</p>
						<p className="text-gray-700 leading-relaxed mt-4">
							In simple terms, it is a lab where students can learn how AI works, build AI models, experiment
							with data and develop technology-based solutions—not just study AI theory.
						</p>
					</div>
					<div className="md:col-span-2 grid grid-cols-2 gap-4">
						{[
							['30', 'User learning environment'],
							['3', 'Compute nodes'],
							['256 GB', 'ECC memory per node'],
							['5th Gen', 'Intel® Xeon® processors'],
						].map(([big, small]) => (
							<div key={small} className="bg-white border border-gray-200 rounded-xl p-5 text-center">
								<p className="text-2xl md:text-3xl font-bold text-blue-600">{big}</p>
								<p className="text-sm text-gray-600 mt-1">{small}</p>
							</div>
						))}
					</div>
				</div>
			</Section>

			{/* 2. Multidisciplinary */}
			<Section id="multidisciplinary" className="bg-white">
				<SectionHeading
					kicker="Beyond computer science"
					title="Why is it called Multidisciplinary?"
					sub="Because AI is not limited to computer science. It can be applied across different academic and professional fields."
				/>
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{DISCIPLINES.map(({ icon: Icon, title, text }) => (
						<div key={title} className="rounded-xl border border-gray-200 p-6 bg-gray-50">
							<div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
								<Icon className="w-6 h-6" />
							</div>
							<h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
							<p className="text-gray-600 text-sm leading-relaxed">{text}</p>
						</div>
					))}
				</div>
			</Section>

			{/* 3. What makes it different */}
			<Section id="capabilities">
				<SectionHeading
					kicker="What makes it different?"
					title="More than a regular computer lab"
					sub="Unlike a regular computer lab, an AI lab provides specialised computing resources and software to support advanced AI development, experimentation and practical learning."
				/>
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{CAPABILITIES.map(({ icon: Icon, title, text }) => (
						<div key={title} className="bg-white border border-gray-200 rounded-xl p-6">
							<Icon className="w-7 h-7 text-blue-600 mb-3" />
							<h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
							<p className="text-gray-600 text-sm leading-relaxed">{text}</p>
						</div>
					))}
				</div>
				<p className="mt-6 text-sm text-gray-600 bg-blue-50 border-l-4 border-blue-600 px-4 py-3 rounded-r">
					Intel's AI lab learning materials emphasise practical Machine Learning, Deep Learning and model
					deployment using Intel's OpenVINO™ toolkit.
				</p>

				<div className="mt-12 grid md:grid-cols-2 gap-8 items-start">
					<div>
						<h3 className="text-xl md:text-2xl font-bold text-gray-900">What does this mean for LBEF?</h3>
						<p className="text-gray-700 mt-3">
							For LBEF, the lab can serve as a practical learning environment where students can:
						</p>
					</div>
					<div className="bg-white border border-gray-200 rounded-xl p-6">
						<List items={LBEF_OUTCOMES} />
					</div>
				</div>
			</Section>

			{/* 4. Inside the lab */}
			<Section id="inside-the-lab" className="bg-white">
				<SectionHeading
					kicker="Inside the lab"
					title="Built for AI Exploration and Development"
					sub="The lab brings together computing infrastructure, development environments and AI technologies to support practical learning and experimentation."
				/>
				<h3 className="font-semibold text-gray-900 mb-4">Key Infrastructure</h3>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{KEY_INFRA.map(({ icon: Icon, label }) => (
						<div key={label} className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-5">
							<div className="w-11 h-11 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
								<Icon className="w-5 h-5" />
							</div>
							<span className="font-medium text-gray-900">{label}</span>
						</div>
					))}
				</div>
			</Section>

			{/* 5. Technical specifications */}
			<Section id="specifications">
				<SectionHeading
					kicker="Technical infrastructure and specifications"
					title="Computing Infrastructure Powering AI Innovation"
					sub="The Intel® Unnati Multidisciplinary AI Lab follows Intel's AI Builder Lab reference architecture, supported by the server and networking infrastructure specified for the LBEF installation."
				/>
				<div className="grid lg:grid-cols-2 gap-8">
					<div>
						<h3 className="text-lg font-bold text-gray-900">Intel® Unnati AI Builder Lab</h3>
						<p className="text-sm text-gray-600 mb-4">Designed for a 30-user learning environment</p>
						<div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
							<table className="w-full">
								<thead className="bg-blue-600 text-white">
									<tr>
										<th className="px-5 py-3 text-left font-semibold">Component</th>
										<th className="px-5 py-3 text-left font-semibold">Specification</th>
									</tr>
								</thead>
								<tbody>
									{BUILDER_LAB_SPECS.map(([k, v], i) => (
										<tr key={k} className={i % 2 ? 'bg-white' : 'bg-gray-50'}>
											<td className="px-5 py-3 text-gray-900 font-medium align-top">{k}</td>
											<td className="px-5 py-3 text-gray-700">{v}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
					<div>
						<h3 className="text-lg font-bold text-gray-900">LBEF Lab – Deployment Infrastructure</h3>
						<p className="text-sm text-gray-600 mb-4">Hardware installed at LBEF College</p>
						<div className="space-y-4">
							{DEPLOYMENT.map(({ icon: Icon, title, items }) => (
								<div key={title} className="bg-white border border-gray-200 rounded-xl p-5">
									<h4 className="font-semibold text-gray-900 flex items-center gap-2">
										<Icon className="w-5 h-5 text-blue-600" /> {title}
									</h4>
									<List items={items} />
								</div>
							))}
						</div>
					</div>
				</div>
			</Section>

			{/* 6. Software */}
			<Section id="software" className="bg-white">
				<SectionHeading
					kicker="AI software and development tools"
					title="The lab's software environment"
					sub="The lab's specified software environment includes:"
				/>
				<ul className="grid md:grid-cols-2 gap-4">
					{SOFTWARE.map((s) => (
						<li key={s} className="flex gap-3 items-start rounded-xl border border-gray-200 bg-gray-50 p-5">
							<Package className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
							<span className="text-gray-800">{s}</span>
						</li>
					))}
				</ul>
			</Section>

			{/* 7. What students gain */}
			<Section id="outcomes">
				<SectionHeading
					kicker="What students can gain"
					title="Building Skills for an AI-Driven Future"
					sub="The Intel® Unnati Multidisciplinary AI Lab aims to help students develop the knowledge and practical understanding needed to explore emerging technologies."
				/>
				<div className="flex flex-wrap gap-3">
					{GAINS.map(({ icon: Icon, label }) => (
						<span
							key={label}
							className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2.5 font-medium text-gray-800"
						>
							<Icon className="w-4 h-4 text-blue-600" /> {label}
						</span>
					))}
				</div>
			</Section>

			{/* 8. Partner + commitment */}
			<Section id="partner" className="bg-white">
				<div className="grid md:grid-cols-2 gap-6">
					<div className="bg-gray-50 border border-gray-200 rounded-xl p-7">
						<p className="text-sm uppercase tracking-wider text-red-600 font-semibold mb-1">
							Technology Collaboration Partner
						</p>
						<h3 className="text-xl font-bold text-gray-900 mb-4">EdGate Technologies Pvt. Ltd.</h3>
						<div className="space-y-3 text-gray-700 leading-relaxed">
							<p>
								The Intel® Unnati Multidisciplinary AI Lab at LBEF has been established in collaboration
								with EdGate Technologies Pvt. Ltd.
							</p>
							<p>
								EdGate Technologies brings technology development and training expertise in areas including
								ARM, VLSI and Digital Signal Processing (DSP).
							</p>
							<p>
								This collaboration aims to strengthen technology-focused learning, practical exploration and
								innovation by connecting academic education with industry-oriented technology expertise.
							</p>
						</div>
						<a
							href="https://edgate.in/"
							target="_blank"
							rel="noopener noreferrer"
							className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full transition"
						>
							Learn more <ExternalLink className="w-4 h-4" />
						</a>
					</div>
					<div className="bg-blue-600 text-white rounded-xl p-7">
						<p className="text-sm uppercase tracking-wider text-blue-100 mb-1">
							LBEF's Commitment to Innovation
						</p>
						<h3 className="text-xl font-bold mb-4 flex items-center gap-2">
							<Rocket className="w-5 h-5" /> Preparing Students for a Technology-Driven World
						</h3>
						<div className="space-y-3 leading-relaxed text-blue-50">
							<p>At LBEF, we believe that education must evolve alongside technological advancements.</p>
							<p>
								The Intel® Unnati Multidisciplinary AI Lab reflects LBEF's commitment to strengthening
								practical learning, encouraging innovation and providing opportunities to explore emerging
								technologies.
							</p>
							<p>
								By bringing together technology, knowledge and creativity, LBEF aims to prepare students to
								understand and contribute to an increasingly AI-driven world.
							</p>
						</div>
					</div>
				</div>
			</Section>
		</div>
	</>
);

export default IntelAiLab;
