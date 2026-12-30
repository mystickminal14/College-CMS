import type { LucideIcon } from 'lucide-react';
import { FlaskConical, GraduationCap, Laptop, MonitorPlay, Presentation, Rocket, School, Search } from 'lucide-react';

/* Text follows the official Call for Papers notice (released January 1, 2027). */

export const EMAIL = 'conference@lbef.edu.np';
export const PHONE = '01-4544356';
export const CONTACT_PERSON = { name: 'Dipesh Gurung', phone: '9840437384' };

export const SECTIONS: [string, string][] = [
	['about', 'About'],
	['tracks', 'Tracks'],
	['showcase', 'Showcase'],
	['dates', 'Dates'],
	['submission', 'Submission'],
	['publication', 'Publication & awards'],
	['contact', 'Contact'],
];

export const AUDIENCE: { icon: LucideIcon; label: string }[] = [
	{ icon: School, label: 'University faculty' },
	{ icon: Search, label: 'Researchers' },
	{ icon: Laptop, label: 'IT industry practitioners' },
	{ icon: GraduationCap, label: 'Students across Nepal' },
];

export const TRACKS = [
	{
		name: 'Track 1',
		title: 'IT Frameworks, Architectures & Models',
		solid: false,
		topics: [
			'AI, machine learning and deep learning models & algorithms',
			'Software engineering methodologies, design patterns and architectures',
			'Cloud-native, distributed, edge and microservices architectures',
			'Cybersecurity, cryptography and zero-trust security frameworks',
			'Privacy-preserving computing, threat modeling and digital forensics',
			'IT governance, risk, compliance (GRC) and digital policy frameworks',
			'Enterprise architecture and digital transformation frameworks',
			'Data engineering, big data models and responsible AI frameworks',
			'Human-computer interaction (HCI) and usability evaluation models',
		],
	},
	{
		name: 'Track 2',
		title: 'IT Applications, Systems & Industry Solutions',
		solid: true,
		topics: [
			'Applied AI, computer vision and intelligent automation systems',
			'Natural language processing (NLP) and Nepali language technology',
			'Web, mobile and cross-platform software applications',
			'IoT, embedded systems and smart infrastructure prototypes',
			'FinTech, digital banking and secure payment platforms in Nepal',
			'E-Governance, civic tech and public-sector digital platforms',
			'HealthTech, EdTech, AgriTech and climate-resilient IT solutions',
			'DevOps, cloud deployment, MLOps and scalable production systems',
			'Industry case studies, cybersecurity operations and software quality',
		],
	},
];

export const SHOWCASE: { icon: LucideIcon; title: string; text: string }[] = [
	{ icon: MonitorPlay, title: 'Live demonstrations', text: 'Run your working project or prototype in front of the audience.' },
	{ icon: Presentation, title: 'Poster presentations', text: 'Explain your idea, method and results on a poster, face to face.' },
	{ icon: Rocket, title: 'Innovative IT projects', text: 'Software, systems and prototypes built to solve a real problem.' },
	{ icon: FlaskConical, title: 'Emerging research', text: 'New research that is ready to be shown and discussed.' },
];

/** ISO date, event name. The conference day is highlighted. */
export const CONFERENCE_DAY = '2027-03-14';
export const DATES: [string, string][] = [
	['2027-01-01', 'CFP Notice Released'],
	['2027-01-18', 'Abstract Submission Deadline'],
	['2027-01-22', 'Abstract Acceptance Notice'],
	['2027-02-18', 'Full Paper Deadline'],
	['2027-03-02', 'Full-Paper Results & Registration'],
	['2027-03-04', 'Final PPT Slide Submission'],
	[CONFERENCE_DAY, 'Conference Date'],
	['2027-04-02', 'Final Revised Paper Publication'],
];

export const STAGES = [
	{
		title: 'Abstract',
		meta: '250–300 words',
		lead: 'Your abstract should include:',
		items: [
			'Purpose',
			'Method',
			'Findings or expected contribution',
			'4–6 keywords',
			'Selected conference track',
			'Presentation format: Oral, Poster or Live Demo',
			'Whether you intend to submit a full paper',
		],
	},
	{
		title: 'Full paper',
		meta: '6–10 pages, optional',
		lead: 'Requirements:',
		items: [
			'Formatted in the LRJSTM template',
			'Referenced in APA 7th edition',
			'Written in English',
			'Anonymized for double-blind review',
			'Each paper is reviewed by at least two reviewers',
		],
	},
];

export const AWARDS: { title: string; note?: string }[] = [
	{ title: 'Best Paper of the Conference' },
	{ title: 'Track Best Paper – IT Frameworks', note: 'Full papers only' },
	{ title: 'Track Best Paper – IT Applications', note: 'Full papers only' },
	{ title: 'Best Live Demo' },
];
