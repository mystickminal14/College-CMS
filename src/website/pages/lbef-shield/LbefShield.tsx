import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
	ShieldCheck,
	HeartPulse,
	Activity,
	GraduationCap,
	MapPin,
	ChevronDown,
	Phone,
	Mail,
	Building2,
	AlertCircle,
	Clock,
	FileText,
	CheckCircle,
	Bandage,
	Bike,
	X,
} from 'lucide-react';
import banner from '../../../assets/lbef-shield/banner.webp';
import Seo from '../../../context/seo';
import { APP_URL } from '../../../constants';
import { ButterflyTitle, MorphoButterfly } from '../../../components/FlyingButterfly';

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const PILLARS = [
	{
		icon: HeartPulse,
		title: 'Financial Support During Medical Emergencies',
		text: 'Helps cover eligible hospitalization and accidental medical expenses through reimbursement within applicable limits.',
	},
	{
		icon: ShieldCheck,
		title: 'Accidental Protection',
		text: 'Provides financial coverage for cases involving accidental death or permanent disability.',
	},
	{
		icon: Activity,
		title: 'Critical Illness Support',
		text: 'Offers financial support for eligible critical illness diagnoses.',
	},
	{
		icon: GraduationCap,
		title: 'Continuity of Education',
		text: 'Provides financial support if a declared parent or legal guardian suffers accidental death or permanent total disability, helping students continue their education.',
	},
	{
		icon: MapPin,
		title: 'Protection Beyond the Classroom',
		text: 'Extends selected benefits to eligible incidents at home, while travelling, or during authorized educational activities.',
	},
];

const COVERAGE_OVERVIEW: [string, string][] = [
	['Accidental Death (AD)', 'Rs. 300,000'],
	['Permanent Total Disablement (PTD)', 'Rs. 300,000'],
	['Permanent Partial Disablement (PPD)', 'As per benefit schedule'],
	['Critical Illness', 'Rs. 100,000'],
	['Hospitalization Expenses', 'Up to Rs. 100,000'],
	['Caretaker Allowance', 'Rs. 1,000/day, max. 10 days'],
	['Accidental OPD Expenses', 'Up to Rs. 5,000'],
	['Education Continuation', 'Up to Rs. 100,000 + Tuition Fee Waiver'],
	['Uniform & Educational Materials', 'Up to Rs. 10,000'],
	['Bicycle Accidental Damage', 'Up to Rs. 10,000'],
	['School Property Damage Liability', 'Up to Rs. 20,000'],
	['Emergency Ambulance', 'Up to Rs. 5,000'],
];

const PPD_SCHEDULE: [string, string][] = [
	['Loss of both arms or both hands', '100%'],
	['Loss of both legs or both feet', '100%'],
	['Loss of one arm and one leg', '100%'],
	['Loss of one arm and one foot', '100%'],
	['Loss of one hand and one foot', '100%'],
	['Total and irrecoverable loss of sight of both eyes', '100%'],
	['Total and irrecoverable loss of one arm or one hand', '100%'],
	['Total and irrecoverable loss of one leg or one foot', '100%'],
	['Total and irrecoverable loss of sight of one eye', '50%'],
	['Loss of thumb and four fingers of one hand', '50%'],
	['Loss of four fingers of one hand', '40%'],
	['Loss of thumb of one hand', '25%'],
	['Loss of index finger of one hand', '10%'],
	['Loss of middle finger of one hand', '6%'],
	['Loss of ring finger of one hand', '5%'],
	['Loss of little finger of one hand', '5%'],
	['Loss of two or more fingers of one hand (other than thumb)', '25%'],
	['Loss of one toe (other than great toe)', '2%'],
	['Loss of great toe', '5%'],
];

const HOSPITAL_SUBLIMITS: [string, string][] = [
	["Room rent/bed charges & doctor's fees", '30% of sum insured, subject to individual restrictions'],
	['Laboratory & pathology', '20% of sum insured'],
	['Medicines & drugs', '20% of sum insured'],
	['Anesthesia, oxygen & surgery', '30% of sum insured'],
];

type Benefit = {
	no: string;
	title: string;
	limit: string;
	subtitle?: string;
	body: React.ReactNode;
};

const List = ({ items }: { items: string[] }) => (
	<ul className="mt-3 space-y-2">
		{items.map((item) => (
			<li key={item} className="flex gap-2.5 text-slate-700">
				<CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#2aa7e8]" />
				<span>{item}</span>
			</li>
		))}
	</ul>
);

const Note = ({ children }: { children: React.ReactNode }) => (
	<p className="mt-5 max-w-[70ch] border-l-2 border-[#2aa7e8] pl-4 text-sm leading-relaxed text-slate-600">
		{children}
	</p>
);

const BENEFITS: Benefit[] = [
	{
		no: '4.1',
		title: 'Personal Accident Protection',
		limit: 'Rs. 300,000',
		body: (
			<>
				<p className="text-gray-700">
					Life can change unexpectedly. If an insured student suffers accidental injury resulting in death or
					permanent disability, this benefit provides financial support to help the family manage the
					consequences.
				</p>
				<List
					items={[
						'Accidental Death (AD) and Permanent Total Disability (PTD): Rs. 300,000',
						'Permanent Partial Disability: Payable according to the approved benefit schedule.',
					]}
				/>
				<h5 className="mt-6 mb-3 font-semibold text-[#14233f]">Permanent Partial Disability Benefit Schedule</h5>
				<div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
					<table className="w-full text-sm">
						<thead className="border-b border-slate-200 bg-[#eaf2fb] text-[#14233f]">
							<tr>
								<th className="px-4 py-3 text-left w-14">S.N.</th>
								<th className="px-4 py-3 text-left">Nature of Disability</th>
								<th className="px-4 py-3 text-right">% of PTD Sum Insured Payable</th>
							</tr>
						</thead>
						<tbody>
							{PPD_SCHEDULE.map(([nature, pct], i) => (
								<tr key={nature} className="border-t border-slate-100">
									<td className="px-4 py-2.5 text-gray-600">{i + 1}</td>
									<td className="px-4 py-2.5 text-gray-800">{nature}</td>
									<td className="px-4 py-2.5 text-right font-medium text-gray-900">{pct}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</>
		),
	},
	{
		no: '4.2',
		title: 'Critical Illness Benefit',
		limit: 'Up to Rs. 100,000',
		subtitle: 'Specified Critical Illness Benefit',
		body: (
			<>
				<p className="text-gray-700">
					A serious illness can create considerable financial and emotional pressure on a family. LBEF EduShield
					provides a lump-sum benefit upon the first diagnosis of a covered critical illness, subject to policy
					terms.
				</p>
				<p className="text-gray-800 font-medium mt-4">Covered conditions listed in the policy include:</p>
				<div className="grid sm:grid-cols-2 gap-x-6">
					<List
						items={[
							'Cancer of specified severity',
							'Kidney failure',
							'Cardiovascular diseases',
							'Liver diseases',
							'Benign brain and spinal tumors',
						]}
					/>
					<List items={['Major organ transplant', 'Stroke', 'ENT diseases', 'Major burns', 'Blindness']} />
				</div>
				<Note>
					The critical illness benefit is payable only once during the policy period upon the first diagnosis of
					a covered condition, subject to a 90-day waiting period and policy definitions.
				</Note>
			</>
		),
	},
	{
		no: '4.3',
		title: 'Hospitalization Cover',
		limit: 'Up to Rs. 100,000',
		subtitle: 'Hospitalization due to covered illness or accidental injury',
		body: (
			<>
				<p className="text-gray-700">
					LBEF EduShield provides reimbursement for reasonable and customary medical expenses incurred for eligible
					hospitalization due to illness or accidental injury during the policy period.
				</p>
				<h5 className="mt-5 mb-3 font-semibold text-[#14233f]">Hospitalization benefit sublimits</h5>
				<div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
					<table className="w-full text-sm">
						<thead className="border-b border-slate-200 bg-[#eaf2fb] text-[#14233f]">
							<tr>
								<th className="px-4 py-3 text-left">Expense</th>
								<th className="px-4 py-3 text-left">Policy limit</th>
							</tr>
						</thead>
						<tbody>
							{HOSPITAL_SUBLIMITS.map(([exp, lim]) => (
								<tr key={exp} className="border-t border-slate-100">
									<td className="px-4 py-2.5 text-gray-800">{exp}</td>
									<td className="px-4 py-2.5 text-gray-800">{lim}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="text-gray-700 mt-4">
					<span className="font-semibold">Deductible:</span> 10% of each admissible claim amount, subject to a
					minimum of Rs. 1,500 per claim.
				</p>
				<p className="text-gray-800 font-medium mt-4">Additional room and doctor fee restrictions:</p>
				<List
					items={[
						'Room/bed charges per day: 1.5% of the sum insured or actual bill, whichever is less.',
						'Doctor fee: Rs. 1,000 per consultation or actual charge, whichever is less.',
					]}
				/>
				<Note>Hospitalization due to illness is subject to a 15-day waiting period.</Note>
			</>
		),
	},
	{
		no: '4.4',
		title: 'Caretaker Allowance Benefit',
		limit: 'Rs. 1,000 per day · Max 10 days',
		body: (
			<>
				<p className="text-gray-700">
					If an insured student is hospitalized under an eligible claim, the policy provides a caretaker
					allowance to help support caretaker expenses.
				</p>
				<List
					items={[
						'Rs. 1,000 per day',
						'Maximum of 10 days',
						'Payable in addition to the hospitalization benefit',
					]}
				/>
				<Note>Subject to a 15-day waiting period and policy conditions.</Note>
			</>
		),
	},
	{
		no: '4.5',
		title: 'Accidental OPD / Domiciliary Medical Expenses',
		limit: 'Up to Rs. 5,000',
		subtitle: 'Accidental outpatient medical expenses per student per policy period',
		body: (
			<>
				<p className="text-gray-700">
					The policy provides reimbursement for eligible outpatient expenses following an accidental injury.
				</p>
				<p className="text-gray-800 font-medium mt-4">Covered expenses include:</p>
				<List
					items={[
						'Doctor consultation fees',
						'Diagnostic tests',
						'Prescribed medicines',
						'Dressing and stitches',
						'Minor procedures',
					]}
				/>
				<Note>
					<span className="font-semibold">Important:</span> This benefit applies to accidental injuries only and
					does not cover outpatient treatment for illnesses or pre-existing conditions. Deductible: Rs. 500 per
					claim. Subject to a 15-day waiting period and applicable policy conditions.
				</Note>
			</>
		),
	},
	{
		no: '4.6',
		title: 'Education Continuation Benefit',
		limit: 'Up to Rs. 100,000',
		subtitle:
			"Support for a student's education following a covered event involving the declared parent or legal guardian",
		body: (
			<>
				<p className="text-gray-700">
					Education should continue despite unfortunate circumstances. If the parent or legal guardian declared
					at the time of insurance and responsible for paying the student's educational expenses suffers
					accidental death or permanent total disablement during the policy period, the policy provides support
					towards the student's annual tuition fees.
				</p>
				<p className="text-gray-800 font-medium mt-4">Coverage details:</p>
				<List
					items={[
						'Reimbursement of annual tuition fees for one academic year, or Rs. 100,000, whichever is less.',
						'Maximum of one declared parent or legal guardian per student.',
						'The declared parent/legal guardian must be registered at policy inception.',
						'The overall aggregate liability under this benefit is Rs. 1,000,000 for all students insured under this benefit for the same institution during the policy period.',
					]}
				/>
				<Note>
					Only core tuition fees are included. Hostel fees, transportation, books, uniforms and optional costs
					are excluded from the definition of tuition fees. No waiting period applies to this benefit.
				</Note>
				<div className="relative mt-6 overflow-hidden rounded-2xl bg-[#14233f] p-6 text-white">
					<MorphoButterfly size={96} className="pointer-events-none absolute -right-3 -top-3 w-24 opacity-90" />
					<p className="relative text-sm font-medium text-sky-200">
						Additional support from LBEF
					</p>
					<h5 className="relative mt-1 text-lg font-bold">Tuition fee waiver</h5>
					<p className="relative mt-2 max-w-[56ch] leading-relaxed text-slate-300">
						In addition to the insurance coverage, LBEF provides institutional support by waiving the
						student's remaining college tuition fees in the event of the accidental death or permanent
						partial disability of their declared fee-paying parent or legal guardian. The waiver is effective
						from the date of the incident, while applicable university fees remain payable by the student.
					</p>
				</div>
			</>
		),
	},
	{
		no: '4.7',
		title: 'Uniform & Educational Materials Benefit',
		limit: 'Up to Rs. 10,000',
		subtitle: 'Accidental damage to eligible educational materials',
		body: (
			<>
				<p className="text-gray-700">
					This benefit provides financial support for the replacement of essential educational items damaged
					due to an accident during covered circumstances.
				</p>
				<p className="text-gray-800 font-medium mt-4">Covered items may include:</p>
				<List items={['School uniforms', 'Books', 'School bags', 'Other learning materials']} />
				<Note>
					Applicable during school hours, school-authorized activities and eligible journeys to and from school.
					Theft is not covered.
				</Note>
			</>
		),
	},
	{
		no: '4.8',
		title: 'Bicycle Cover',
		limit: 'Up to Rs. 10,000',
		subtitle: "Accidental physical damage to a student's bicycle",
		body: (
			<>
				<p className="text-gray-700">
					The policy covers eligible accidental physical damage to a student's bicycle.
				</p>
				<List
					items={['Coverage applies 24 hours a day within Nepal.', 'Benefit limit: Up to Rs. 10,000.']}
				/>
				<Note>Bicycle theft, mysterious disappearance or unexplained loss is not covered.</Note>
			</>
		),
	},
	{
		no: '4.9',
		title: 'School Property Damage Liability',
		limit: 'Up to Rs. 20,000',
		subtitle: 'Accidental damage to school-owned property',
		body: (
			<>
				<p className="text-gray-700">
					This benefit provides reimbursement for eligible accidental damage caused by the student to
					school-owned property, where the student is legally liable for the damage.
				</p>
				<p className="text-gray-800 font-medium mt-4">Examples of school property include:</p>
				<List
					items={[
						'Laboratory equipment',
						'Classroom furniture',
						'Computers',
						'Library books',
						'Sports equipment',
					]}
				/>
				<Note>
					Applies during school hours or school-authorized activities. Payment is subject to proof of liability
					and proof of payment to the educational institution.
				</Note>
			</>
		),
	},
	{
		no: '4.10',
		title: 'Emergency Ambulance Benefit',
		limit: 'Up to Rs. 5,000',
		subtitle: 'Emergency ambulance expenses',
		body: (
			<>
				<p className="text-gray-700">
					The policy reimburses eligible emergency ambulance expenses following an accident or covered illness.
				</p>
				<List items={['Rs. 2,500 per use', 'Up to 2 times per year']} />
			</>
		),
	},
];

const ELIGIBILITY: [string, string][] = [
	['Student Status', 'Student must be enrolled at LBEF and included in the insurance policy schedule.'],
	['Age Limit', 'Up to 40 years at the time of enrollment.'],
	[
		'Declared Parent/Guardian',
		'Must be registered at the time of insurance and declared as the fee-paying parent or legal guardian.',
	],
	['Enrollment', 'Student must be included in the insurance policy schedule.'],
	['Policy Duration', 'Coverage is valid for the specified policy period of one year.'],
];

const ADDITIONAL_ELIGIBILITY = [
	'Only one declared parent or legal guardian is permitted per student under the policy.',
	"The declared parent or legal guardian must be responsible for the student's educational expenses.",
	'Coverage is subject to the applicable policy commencement and expiry dates.',
];

const EXCLUSIONS = [
	'Pre-existing illnesses or medical conditions, where applicable.',
	'Self-inflicted injuries, attempted suicide or intentional acts.',
	'Alcohol or drug abuse.',
	'Unlawful or criminal activities.',
	'War, invasion, civil war, rebellion, terrorism or nuclear risks.',
	'Professional or hazardous sports unless specifically covered.',
	'Cosmetic or elective treatment unless medically necessary due to an insured accident.',
	'Congenital abnormalities or birth defects unless specifically covered.',
	'Normal wear and tear, gradual deterioration or mechanical breakdown.',
	'Theft, mysterious disappearance or unexplained loss of bicycles, uniforms or educational materials.',
	'Deliberate or malicious damage to school property.',
	'Pregnancy, childbirth, caesarean section, miscarriage, abortion, prenatal and postnatal care, infertility treatment and newborn care.',
	'Eye care, dental treatment, spectacles, contact lenses and hearing aids unless required due to an insured accident.',
	'Psychiatric disorders, psychological disorders and mental health treatment.',
	'Sexually transmitted infections and diseases, including HIV/AIDS and related conditions.',
	'Routine medical check-ups, vaccinations and preventive healthcare.',
	'Experimental or unproven treatments.',
	'Treatment received outside Nepal, except personal accident and critical illness benefits as applicable under the policy.',
	'Treatment not prescribed by a registered medical practitioner.',
];

const WAITING_PERIODS: [string, string][] = [
	['Critical Illness', '90 days'],
	['Hospitalization Due to Illness', '15 days'],
	['Caretaker Allowance', '15 days'],
	['Accidental OPD Cover', '15 days'],
	['Personal Accident & Accidental Injury Benefits', 'No waiting period'],
	['Education Continuation Benefit', 'No waiting period'],
];

const DISCLAIMER_DOCS: [string, string][] = [
	['Click Here – Document 1 (PDF)', '/docs/lbef-edushield/disclaimer-1.pdf'],
	['Click Here – Document 2 (PDF)', '/docs/lbef-edushield/disclaimer-2.pdf'],
];

const CLAIM_STEPS = [
	{
		title: 'Notify LBEF Sanjeevani',
		text: 'Inform LBEF Sanjeevani about the incident. Claims must be notified within 30 days, as specified in the policy document.',
	},
	{
		title: 'Collect the Required Documents',
		text: 'Collect medical reports, bills, discharge summaries, prescriptions and other relevant documents depending on the type of claim.',
	},
	{
		title: 'Submit Your Claim',
		text: 'Submit the completed claim form and all required supporting documents to LBEF Sanjeevani for further processing.',
	},
	{
		title: 'Claim Verification',
		text: 'Siddhartha Premier Insurance Limited reviews the claim, documents and applicable policy conditions.',
	},
	{
		title: 'Claim Settlement',
		text: 'Upon approval, the insurer settles the admissible claim according to the policy terms and conditions.',
	},
];

const REQUIRED_DOCS: { title: string; items: string[] }[] = [
	{
		title: 'For hospitalization and medical claims',
		items: [
			'Completed insurance claim form.',
			'Student identification card or proof of enrollment.',
			'Hospital bills and receipts.',
			'Medical reports and prescriptions.',
			'Discharge summary, if hospitalized.',
			'Diagnostic reports, where applicable.',
			'Proof of payment.',
			'Any other documents required by Siddhartha Premier Insurance Limited.',
		],
	},
	{
		title: 'For accident-related claims',
		items: [
			'Completed insurance claim form.',
			'Student ID or enrollment verification.',
			'Medical reports and treatment records.',
			'Hospital bills and receipts.',
			'Accident details.',
			'Police report, where applicable.',
			'Photographs or supporting evidence, where relevant.',
			'Any additional documents requested by the insurer.',
		],
	},
	{
		title: 'For critical illness claims',
		items: [
			'Completed insurance claim form.',
			'Student identification or enrollment verification.',
			'Specialist medical reports.',
			'Diagnostic reports confirming the illness.',
			'Hospital records, where applicable.',
			'Any other documents required by the insurer.',
		],
	},
	{
		title: 'For Education Continuation Benefit',
		items: [
			'Completed claim form.',
			'Student identification and proof of enrollment.',
			'Proof of the declared parent/legal guardian.',
			'Death certificate, where applicable.',
			'Medical and disability documentation, where applicable.',
			'Evidence of permanent total disablement, where applicable.',
			'Tuition fee statement or official tuition fee documents.',
			'Any other documents required by the insurer.',
		],
	},
];

const TERMS: [string, string][] = [
	[
		'Policy eligibility',
		'Coverage applies only to students officially admitted to LBEF and their declared parents or legal guardians registered under the applicable insurance policy, subject to its terms and conditions.',
	],
	[
		'Policy period',
		'Coverage applies during the specified policy period, subject to policy commencement and expiry dates.',
	],
	[
		'Policy benefits',
		'All benefits are subject to applicable policy limits, sublimits, definitions, deductibles, exclusions and conditions.',
	],
	[
		'Personal accident coverage',
		'Accidental death, permanent total disablement and permanent partial disablement claims are assessed according to the policy definitions and benefit schedule.',
	],
	[
		'Critical illness',
		'The critical illness benefit is payable only once during the policy period upon the first diagnosis of a covered condition, subject to the policy conditions and waiting period.',
	],
	[
		'Hospitalization',
		"Hospitalization expenses are subject to the policy's benefit limits, sublimits, deductible and applicable waiting period.",
	],
	[
		'Education continuation',
		"This benefit applies only when the declared parent or legal guardian responsible for the student's tuition suffers accidental death or permanent total disablement during the policy period.",
	],
	[
		'Declared guardian',
		'The parent or legal guardian must be declared at the time of insurance. The policy document specifies restrictions on changing the declared guardian.',
	],
	[
		'Claim notification',
		'The insured student, parent or educational institution must notify Siddhartha Premier Insurance Limited within 30 days, as specified in the policy.',
	],
	[
		'Claim documentation',
		'Claims must be accompanied by the required supporting documents and any additional documents reasonably required by the insurer.',
	],
	[
		'Geographical scope',
		'Coverage varies by benefit. Certain benefits apply within Nepal, while the policy provides worldwide territorial scope for applicable personal accident, disablement, accident-related medical expense and critical illness benefits.',
	],
	[
		'Policy exclusions',
		'Claims arising from excluded events, conditions or treatments will not be payable unless specifically covered under the policy.',
	],
	[
		'Claim settlement',
		'Claims are assessed and settled by Siddhartha Premier Insurance Limited according to the policy terms and conditions.',
	],
	[
		'Official policy precedence',
		'The actual policy issued by Siddhartha Premier Insurance Limited shall govern all claims, coverage, disputes, exclusions and interpretations.',
	],
];

const FAQS: [string, string][] = [
	[
		'What is LBEF EduShield?',
		'LBEF EduShield is a student-focused insurance protection initiative offered by LBEF in partnership with Siddhartha Premier Insurance Limited. It provides eligible students with financial protection against covered accidents, specified critical illnesses, hospitalization and other insured risks.',
	],
	[
		'Who is eligible?',
		'Students officially admitted to LBEF, up to the age of 40 years, along with their declared parents or legal guardians, are eligible for coverage under the applicable group insurance policy, subject to policy requirements.',
	],
	[
		'What does LBEF EduShield cover?',
		'LBEF EduShield includes accidental death and permanent disability, specified critical illnesses, hospitalization, caretaker allowance, accidental OPD medical expenses, education continuation, accidental damage to educational materials and bicycles, school property damage liability and emergency ambulance expenses, subject to the applicable policy conditions.',
	],
	[
		'How can I claim insurance?',
		'Notify LBEF Sanjeevani and submit the completed claim form with all required documents within 30 days of the incident. LBEF Sanjeevani will forward them to SPIL for claim verification and settlement as per policy terms and conditions.',
	],
	[
		'Do I need original medical bills?',
		'Medical bills, receipts and supporting medical documents are required for reimbursement claims. Whether originals are mandatory for each claim should be confirmed with Siddhartha Premier Insurance Limited or the designated LBEF insurance support team before submitting them.',
	],
	[
		'Can I visit any hospital?',
		'Yes, you may visit any hospital for treatment, subject to the coverage limits and policy terms and conditions.',
	],
	[
		'Is every illness covered?',
		'No. The policy covers hospitalization for eligible illnesses subject to waiting periods, exclusions, policy conditions and limits. Specified critical illnesses are covered under a separate benefit. Pre-existing conditions and certain other illnesses, treatments and circumstances may be excluded.',
	],
	[
		'What if I lose my student ID?',
		"Please contact LBEF's student administration or designated insurance support team to verify your enrollment and identity and obtain guidance on the alternative documents you may submit.",
	],
	[
		'How can I track my claim?',
		'For claim status updates, please contact LBEF Sanjeevani or reach SPIL at 01-5329617 / 9851014898 for assistance.',
	],
	[
		'Who should I contact?',
		'For insurance claim-related assistance and support, students may contact LBEF Sanjeevani. Claim assessment and settlement are handled directly by Siddhartha Premier Insurance Limited (SPIL) in accordance with the policy terms and conditions.',
	],
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* What happened? — the benefits that apply to each situation          */
/* ------------------------------------------------------------------ */

const SITUATIONS: { id: string; label: string; icon: LucideIcon; benefits: string[] }[] = [
	{ id: 'accident', label: 'I had an accident', icon: Bandage, benefits: ['4.1', '4.3', '4.5', '4.10'] },
	{ id: 'illness', label: 'I was diagnosed with an illness', icon: Activity, benefits: ['4.2', '4.3', '4.4'] },
	{ id: 'hospital', label: 'I was admitted to hospital', icon: HeartPulse, benefits: ['4.3', '4.4', '4.10'] },
	{ id: 'guardian', label: 'Something happened to my parent or guardian', icon: GraduationCap, benefits: ['4.6'] },
	{ id: 'damage', label: 'My things or college property were damaged', icon: Bike, benefits: ['4.7', '4.8', '4.9'] },
];

/** days of waiting, for the to-scale chart (0 = from day one) */
const WAIT_DAYS: Record<string, number> = { '90 days': 90, '15 days': 15, 'No waiting period': 0 };

const NAV = [
	['overview', 'Overview'],
	['coverage', 'What is covered'],
	['eligibility', 'Who is eligible'],
	['waiting-periods', 'Waiting periods'],
	['exclusions', 'What is not covered'],
	['claims', 'How to claim'],
	['terms', 'Terms'],
	['faqs', 'Questions'],
	['contact', 'Contact'],
] as const;

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

const H2 = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
	<div className="mb-7 max-w-[62ch]">
		<h2 className="text-[1.75rem] md:text-[2.1rem] font-bold leading-tight tracking-[-0.015em] text-[#14233f]">{children}</h2>
		{sub && <p className="mt-3 text-[1.05rem] leading-relaxed text-slate-600">{sub}</p>}
	</div>
);

const Part = ({ id, children }: { id: string; children: React.ReactNode }) => (
	<section id={id} className="scroll-mt-24 border-t border-slate-200 py-14 first-of-type:border-t-0 first-of-type:pt-2 md:py-16">
		{children}
	</section>
);

/** highlights the part of the page being read in the contents list */
const useActiveSection = (ids: readonly string[]) => {
	const [active, setActive] = useState(ids[0]);
	useEffect(() => {
		const io = new IntersectionObserver(
			(entries) => {
				const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (seen[0]) setActive(seen[0].target.id);
			},
			{ rootMargin: '-20% 0px -70% 0px' },
		);
		ids.forEach((id) => {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		});
		return () => io.disconnect();
	}, [ids]);
	return active;
};

const BenefitRow = ({ benefit, open, onToggle, dim }: { benefit: Benefit; open: boolean; onToggle: () => void; dim: boolean }) => (
	<div id={`benefit-${benefit.no}`} className={`scroll-mt-28 border-b border-slate-200 transition-opacity ${dim ? 'opacity-35' : ''}`}>
		<button
			type="button"
			data-snapshot="open"
			onClick={onToggle}
			aria-expanded={open}
			className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2aa7e8] md:grid-cols-[1fr_minmax(10rem,auto)_1.25rem]"
		>
			<span>
				<span className="block font-semibold text-[#14233f]">{benefit.title}</span>
				{benefit.subtitle && <span className="mt-0.5 block text-sm text-slate-500">{benefit.subtitle}</span>}
			</span>
			<span className="text-right text-[0.95rem] font-semibold tabular-nums text-[#1f4e9c]">{benefit.limit}</span>
			<ChevronDown className={`hidden h-5 w-5 self-center text-slate-400 transition-transform md:block ${open ? 'rotate-180' : ''}`} />
		</button>
		{open && <div className="max-w-[68ch] pb-7 leading-relaxed">{benefit.body}</div>}
	</div>
);

/** the policy at a glance, laid out like the insurance card a student would carry */
const PolicyCard = () => (
	<figure className="relative mx-auto w-full max-w-md lg:rotate-[-2deg]">
		<div className="relative overflow-hidden rounded-[1.4rem] bg-[linear-gradient(135deg,#1f4e9c_0%,#14233f_70%)] p-6 text-white shadow-[0_24px_48px_-20px_rgba(20,35,63,.55)] sm:p-7">
			{/* fine security pattern, like printed cards */}
			<div className="pointer-events-none absolute inset-0 opacity-[0.12] [background:repeating-radial-gradient(circle_at_110%_-10%,transparent_0_9px,#fff_9px_10px)]" />
			<div className="relative flex items-start justify-between gap-4">
				<div>
					<p className="text-sm text-sky-200">SPIL Vidyarthi Surakshya Policy</p>
					<p className="mt-0.5 text-2xl font-bold tracking-[-0.01em]">LBEF EduShield</p>
				</div>
				<ShieldCheck className="mr-10 h-8 w-8 shrink-0 text-sky-200 sm:mr-6" />
			</div>
			<dl className="relative mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
				<div><dt className="text-sky-200/80">Insured</dt><dd className="font-medium">LBEF students, up to 40</dd></div>
				<div><dt className="text-sky-200/80">Premium</dt><dd className="font-medium">Paid by LBEF College</dd></div>
				<div><dt className="text-sky-200/80">Cover</dt><dd className="font-medium">24 hours, across Nepal</dd></div>
				<div><dt className="text-sky-200/80">Policy period</dt><dd className="font-medium">One year</dd></div>
			</dl>
			<dl className="relative mt-6 divide-y divide-white/10 border-t border-white/15 text-sm">
				{[
					['Accidental death or total disablement', 'Rs. 300,000'],
					['Hospital stay', 'Up to Rs. 100,000'],
					['Critical illness', 'Rs. 100,000'],
					['Education continuation', 'Up to Rs. 100,000'],
				].map(([k, v]) => (
					<div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
						<dt className="text-slate-300">{k}</dt>
						<dd className="whitespace-nowrap font-semibold tabular-nums">{v}</dd>
					</div>
				))}
			</dl>
		</div>
		{/* the Evolve butterfly resting on the card's corner, as on the EduShield logo */}
		<MorphoButterfly size={112} className="bfh-perch pointer-events-none absolute -right-6 -top-16 w-24 sm:-right-12 drop-shadow-[0_8px_10px_rgba(18,105,211,.35)] sm:w-28" />
		<figcaption className="mt-4 text-center text-xs text-slate-500">
			Limits are summarised. All benefits follow the policy terms.
		</figcaption>
	</figure>
);

const FaqItem = ({ q, a }: { q: string; a: string }) => (
	<details className="group border-b border-slate-200">
		<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-[#14233f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2aa7e8] [&::-webkit-details-marker]:hidden">
			{q}
			<ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
		</summary>
		<p className="max-w-[68ch] pb-5 leading-relaxed text-slate-700">{a}</p>
	</details>
);

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const LbefShield = () => {
	const [openBenefit, setOpenBenefit] = useState<string | null>(null);
	const [situation, setSituation] = useState<string | null>(null);
	const [docTab, setDocTab] = useState(0);
	const [allExclusions, setAllExclusions] = useState(false);
	const [allTerms, setAllTerms] = useState(false);
	const active = useActiveSection(NAV.map(([id]) => id));

	const match = SITUATIONS.find((s) => s.id === situation);
	const pickSituation = (id: string) => {
		const next = situation === id ? null : id;
		setSituation(next);
		const s = SITUATIONS.find((x) => x.id === next);
		setOpenBenefit(s ? s.benefits[0] : null);
	};

	return (
		<>
			<Seo
				title="LBEF EduShield – Student Insurance | LBEF College Nepal"
				description="LBEF EduShield is a student insurance initiative by LBEF in collaboration with Siddhartha Premier Insurance Limited, providing financial protection against accidents, critical illness, hospitalization and more."
				url={`${APP_URL}/lbef-edushield`}
			/>

			<div className="bg-[#f4f8fc] text-slate-800">
				{/* the official banner */}
				<div className="bg-white px-4 pt-6 pb-12 sm:px-6 lg:px-8">
					<img
						src={banner}
						alt="LBEF EduShield – Secure today. Evolve tomorrow. More than insurance. A support system for students."
						className="mx-auto block h-auto w-full max-w-6xl rounded-2xl"
					/>
				</div>

				{/* what it is, in one breath, and where to start */}
				<div className="bg-white pb-14">
					<div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
						<div>
							<h1 className="text-[2.2rem] font-bold leading-[1.1] tracking-[-0.02em] text-[#14233f] md:text-[2.9rem]">
								<ButterflyTitle>LBEF students are insured, and the college pays the premium.</ButterflyTitle>
							</h1>
							<p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate-600">
								LBEF EduShield is student insurance from LBEF and Siddhartha Premier Insurance Limited (SPIL).
								It helps with the cost of accidents, serious illness, hospital stays, and keeping your
								education going if something happens to the parent or guardian who pays your fees.
							</p>
						</div>
						<PolicyCard />
					</div>
				</div>

				{/* claim help, always one step away */}
				<div className="border-y border-slate-200 bg-[#eaf2fb]">
					<div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
						<p className="text-[#14233f]">
							<span className="font-semibold">Need to make a claim?</span>{' '}
							<span className="text-slate-600">Tell LBEF Sanjeevani within 30 days of the incident. They help with the form and documents.</span>
						</p>
						<div className="flex shrink-0 gap-2">
							<a href="tel:014544356" className="inline-flex items-center gap-2 rounded-lg bg-[#1f4e9c] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183f80]">
								<Phone className="h-4 w-4" /> Call 01-4544356
							</a>
							<a href="#claims" className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#1f4e9c] ring-1 ring-[#c9dcf2] hover:bg-sky-50">
								See the claim steps
							</a>
						</div>
					</div>
				</div>

				<div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[13rem_1fr] lg:px-8">
					{/* contents */}
					<nav aria-label="On this page" className="hidden lg:block">
						<ol className="sticky top-28 space-y-0.5 border-l border-slate-200">
							{NAV.map(([id, label]) => (
								<li key={id}>
									<a
										href={`#${id}`}
										className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${active === id
											? 'border-[#1f4e9c] font-semibold text-[#1f4e9c]'
											: 'border-transparent text-slate-500 hover:text-slate-800'}`}
									>
										{label}
									</a>
								</li>
							))}
						</ol>
					</nav>

					<div className="min-w-0">
						{/* phones: contents as a scroller */}
						<div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
							{NAV.map(([id, label]) => (
								<a key={id} href={`#${id}`} className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
									{label}
								</a>
							))}
						</div>

						<Part id="overview">
							<H2>What is LBEF EduShield?</H2>
							<div className="max-w-[68ch] space-y-4 text-[1.05rem] leading-relaxed text-slate-700">
								<p>
									LBEF EduShield is a student insurance initiative introduced by Lord Buddha Education Foundation
									(LBEF) in collaboration with <strong>Siddhartha Premier Insurance Limited (SPIL)</strong>,
									designed to provide financial protection to students and their families against specified
									unforeseen risks.
								</p>
								<p>
									Through this initiative, LBEF aims to support students and their families by helping reduce the
									financial burden associated with eligible insured events, according to the applicable insurance
									policy terms and conditions. LBEF EduShield reflects LBEF's commitment to student wellbeing,
									safety and a supportive learning environment, helping students focus on their education with
									greater peace of mind.
								</p>
							</div>

							<ul className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
								{PILLARS.map(({ icon: Icon, title, text }) => (
									<li key={title} className="flex gap-4">
										<Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#2aa7e8]" />
										<div>
											<h3 className="font-semibold text-[#14233f]">{title}</h3>
											<p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{text}</p>
										</div>
									</li>
								))}
							</ul>

							<div id="disclaimer" className="mt-10 scroll-mt-28 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
								<h3 className="flex items-center gap-2 font-semibold text-[#14233f]">
									<AlertCircle className="h-5 w-5 text-[#c8102e]" /> Disclaimer
								</h3>
								<p className="mt-2 max-w-[70ch] leading-relaxed text-slate-700">
									LBEF College pays the insurance premium to Siddhartha Premier Insurance Limited (SPIL) on behalf
									of its students under the SPIL Vidyarthi Surakshya Policy. LBEF College has no involvement or
									responsibility in the claim assessment or settlement process, which is handled directly by SPIL
									in accordance with the policy terms and conditions.
								</p>
								<div className="mt-4 flex flex-wrap gap-3">
									{DISCLAIMER_DOCS.map(([, href], i) => (
										<a
											key={href}
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-2 rounded-lg bg-[#eaf2fb] px-4 py-2 text-sm font-semibold text-[#1f4e9c] hover:bg-[#dbe9f8]"
										>
											<FileText className="h-4 w-4" /> Disclaimer document {i + 1} (PDF)
										</a>
									))}
								</div>
							</div>
						</Part>

						<Part id="coverage">
							<H2 sub="Pick what happened to see the benefits that may apply, or open any benefit below for its full details and limits.">
								What is covered
							</H2>

							{/* the finder */}
							<div className="rounded-2xl bg-[#14233f] p-5 text-white md:p-6">
								<p className="font-semibold">What happened?</p>
								<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="What happened?">
									{SITUATIONS.map(({ id, label, icon: Icon }) => {
										const on = situation === id;
										return (
											<button
												key={id}
												type="button"
												aria-pressed={on}
												onClick={() => pickSituation(id)}
												className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2aa7e8] ${on
													? 'bg-[#2aa7e8] text-[#0b1a33]'
													: 'bg-white/10 text-white hover:bg-white/20'}`}
											>
												<Icon className="h-4 w-4" /> {label}
											</button>
										);
									})}
								</div>
								<p className="mt-4 min-h-[1.5rem] text-sm text-slate-300" aria-live="polite">
									{match
										? `${match.benefits.length === 1 ? 'This benefit' : `These ${match.benefits.length} benefits`} may apply, subject to the policy terms: ${match.benefits
												.map((no) => BENEFITS.find((b) => b.no === no)?.title)
												.join(', ')}.`
										: 'Every benefit is listed below.'}
								</p>
							</div>

							<div className="mt-6 border-t border-slate-300">
								{BENEFITS.map((b) => (
									<BenefitRow
										key={b.no}
										benefit={b}
										dim={!!match && !match.benefits.includes(b.no)}
										open={openBenefit === b.no}
										onToggle={() => setOpenBenefit(openBenefit === b.no ? null : b.no)}
									/>
								))}
							</div>

							<details className="group mt-8 rounded-2xl bg-white ring-1 ring-slate-200">
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-[#14233f] [&::-webkit-details-marker]:hidden">
									All coverage limits at a glance
									<ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
								</summary>
								<dl className="divide-y divide-slate-100 px-6 pb-4">
									{COVERAGE_OVERVIEW.map(([k, v]) => (
										<div key={k} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-2.5">
											<dt className="text-slate-700">{k}</dt>
											<dd className="font-semibold tabular-nums text-[#14233f]">{v}</dd>
										</div>
									))}
								</dl>
							</details>
							<Note>
								All benefit limits are subject to the policy's applicable conditions, sublimits, deductibles,
								eligibility requirements and exclusions.
							</Note>
						</Part>

						<Part id="eligibility">
							<H2 sub="LBEF EduShield is designed for students enrolled under the applicable group insurance arrangement.">
								Who is eligible
							</H2>
							<dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
								{ELIGIBILITY.map(([k, v]) => (
									<div key={k}>
										<dt className="font-semibold text-[#14233f]">{k}</dt>
										<dd className="mt-1 leading-relaxed text-slate-600">{v}</dd>
									</div>
								))}
							</dl>
							<h3 className="mt-10 font-semibold text-[#14233f]">Additional eligibility conditions</h3>
							<List items={ADDITIONAL_ELIGIBILITY} />
							<Note>
								The final eligibility of an individual student is subject to enrollment and inclusion in the policy
								schedule issued by the insurer.
							</Note>

							<h3 className="mt-10 font-semibold text-[#14233f]">Where you are covered</h3>
							<p className="mt-1 text-slate-700">
								The policy provides 24-hour coverage throughout the policy period within Nepal, including:
							</p>
							<List
								items={[
									'At school, college, university or hostel premises.',
									'While travelling to or from the educational institution.',
									'During institution-authorized activities, educational tours and events.',
									'At home or other locations within Nepal.',
								]}
							/>
							<p className="mt-4 text-sm text-slate-500">
								Certain personal accident and critical illness benefits have worldwide territorial coverage, as
								specified in the policy.
							</p>
						</Part>

						<Part id="waiting-periods">
							<H2 sub="The waiting period starts from the date your insurance coverage begins. You can access each benefit only after completing its specified waiting period.">
								Waiting periods
							</H2>
							{/* drawn to scale: day 0 to day 90 */}
							<div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 md:p-6">
								<ul className="space-y-4">
									{WAITING_PERIODS.map(([benefit, wait]) => {
										const d = WAIT_DAYS[wait] ?? 0;
										return (
											<li key={benefit} className="grid gap-1.5 md:grid-cols-[16rem_1fr] md:items-center md:gap-6">
												<span className="text-[0.95rem] text-slate-700">{benefit}</span>
												<span className="flex items-center gap-3">
													<span className="relative h-2.5 flex-1 rounded-full bg-[#e3f3fc]">
														{d > 0 && (
															<span className="absolute inset-y-0 left-0 rounded-full bg-[repeating-linear-gradient(135deg,#9fb3cf_0_4px,#c7d4e6_4px_8px)]" style={{ width: `${(d / 90) * 100}%` }} />
														)}
														<span className="absolute inset-y-0 rounded-r-full bg-[#2aa7e8]" style={{ left: `${(d / 90) * 100}%`, right: 0 }} />
													</span>
													<span className={`w-28 shrink-0 text-right text-sm font-semibold tabular-nums ${d ? 'text-[#14233f]' : 'text-[#1a7fb5]'}`}>
														{d ? `${d} days` : 'From day one'}
													</span>
												</span>
											</li>
										);
									})}
								</ul>
								<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 md:ml-[17.5rem]">
									<span className="inline-flex items-center gap-2"><span className="h-2.5 w-5 rounded-full bg-[repeating-linear-gradient(135deg,#9fb3cf_0_4px,#c7d4e6_4px_8px)]" /> Waiting</span>
									<span className="inline-flex items-center gap-2"><span className="h-2.5 w-5 rounded-full bg-[#2aa7e8]" /> Covered</span>
									<span>Scale: 0 to 90 days from the start of cover</span>
								</div>
							</div>
							<Note>
								<span className="font-semibold">Note:</span> Benefits with no waiting period are available from the
								start of your insurance coverage, subject to the applicable terms and conditions.
							</Note>
						</Part>

						<Part id="exclusions">
							<H2 sub="Insurance coverage is subject to exclusions, waiting periods, deductibles, sublimits and other policy conditions.">
								What is not covered
							</H2>
							<p className="font-semibold text-[#14233f]">Major exclusions include:</p>
							<ul className="mt-4 grid gap-x-10 gap-y-3 md:grid-cols-2">
								{(allExclusions ? EXCLUSIONS : EXCLUSIONS.slice(0, 8)).map((e) => (
									<li key={e} className="flex gap-3 text-[0.95rem] leading-relaxed text-slate-700">
										<X className="mt-1 h-4 w-4 shrink-0 text-[#c8102e]" aria-hidden />
										<span>{e}</span>
									</li>
								))}
							</ul>
							{!allExclusions && (
								<button type="button" data-snapshot="open" onClick={() => setAllExclusions(true)} className="mt-5 text-sm font-semibold text-[#1f4e9c] hover:underline">
									Show all {EXCLUSIONS.length} exclusions
								</button>
							)}
							<p className="mt-6 text-sm text-slate-500">
								For the complete list of exclusions and limitations, please refer to the official insurance policy
								document.
							</p>
						</Part>

						<Part id="claims">
							<H2 sub="If a student experiences an event covered by LBEF EduShield, the student or parent can initiate the reimbursement process with the assistance of LBEF's student support team.">
								How to claim
							</H2>
							<ol className="relative ml-4 border-l-2 border-[#cfe3f5]">
								{CLAIM_STEPS.map((s, i) => (
									<li key={s.title} className="relative pb-8 pl-9 last:pb-0">
										<span className="absolute -left-[17px] top-0 grid h-8 w-8 place-items-center rounded-full bg-[#1f4e9c] text-sm font-bold text-white ring-4 ring-[#f4f8fc]">
											{i + 1}
										</span>
										<h3 className="pt-1 font-semibold text-[#14233f]">{s.title}</h3>
										<p className="mt-1 max-w-[62ch] leading-relaxed text-slate-600">{s.text}</p>
										{i < 3 && <p className="mt-1 text-xs font-medium text-slate-400">With LBEF Sanjeevani</p>}
										{i >= 3 && <p className="mt-1 text-xs font-medium text-slate-400">By SPIL</p>}
									</li>
								))}
							</ol>
							<Note>
								<span className="font-semibold">Important:</span> Claims should be notified to Siddhartha Premier
								Insurance Limited within 30 days, as specified in the policy. The claim must be supported by the
								required documentation and will be assessed according to the insurer's policy terms.
							</Note>

							<h3 className="mt-12 text-xl font-bold text-[#14233f]">Documents you may need</h3>
							<p className="mt-1 text-slate-600">
								Depending on the type of claim, students or parents may be required to submit the following documents.
							</p>
							<div className="mt-5 rounded-2xl bg-white ring-1 ring-slate-200">
								<div role="tablist" aria-label="Type of claim" className="flex gap-1 overflow-x-auto border-b border-slate-200 px-3 pt-3">
									{REQUIRED_DOCS.map((d, i) => (
										<button
											key={d.title}
											type="button"
											role="tab"
											data-snapshot="tab"
											aria-selected={docTab === i}
											onClick={() => setDocTab(i)}
											className={`shrink-0 rounded-t-lg border-b-2 px-4 py-2.5 text-sm font-medium transition ${docTab === i
												? 'border-[#1f4e9c] text-[#1f4e9c]'
												: 'border-transparent text-slate-500 hover:text-slate-800'}`}
										>
											{d.title.replace(/^For /, '').replace(/^./, (c) => c.toUpperCase())}
										</button>
									))}
								</div>
								<div role="tabpanel" className="p-6">
									<List items={REQUIRED_DOCS[docTab].items} />
								</div>
							</div>
							<p className="mt-4 text-sm text-slate-500">
								The final document requirements may differ according to the nature of the claim. Siddhartha Premier
								Insurance Limited may request additional supporting documents during claim assessment.
							</p>

							<div className="mt-12 grid gap-8 md:grid-cols-2">
								<div>
									<h3 className="flex items-center gap-2 text-xl font-bold text-[#14233f]">
										<Clock className="h-5 w-5 text-[#2aa7e8]" /> How long a claim takes
									</h3>
									<div className="mt-3 space-y-3 leading-relaxed text-slate-700">
										<p>
											Every insurance claim undergoes a verification and assessment process to ensure that it meets
											the requirements of the insurance policy.
										</p>
										<p>
											Once the required documents are submitted, Siddhartha Premier Insurance Limited reviews the
											claim and determines the admissible amount according to the applicable policy terms.
										</p>
										<p>
											The processing time depends on the nature of the claim, completeness of the submitted documents
											and the insurer's assessment process. The insurance proposal document does not specify a fixed
											claim processing timeline in days.
										</p>
									</div>
								</div>
								<div className="self-start rounded-2xl bg-[#eaf2fb] p-6">
									<p className="font-semibold text-[#14233f]">To help avoid delays</p>
									<List
										items={[
											'Submit all required documents together.',
											'Ensure that bills and reports are clear and readable.',
											'Provide accurate student and policy information.',
											'Respond promptly if the insurer requests additional documents.',
										]}
									/>
									<p className="mt-4 text-sm text-slate-600">
										LBEF's designated student insurance support team can assist students in communicating with the
										insurance company regarding claim updates.
									</p>
								</div>
							</div>
						</Part>

						<Part id="terms">
							<H2 sub="All benefits under LBEF EduShield are subject to the official insurance policy terms, conditions, definitions, exclusions and limitations. The following conditions apply:">
								Terms and conditions
							</H2>
							<dl className="grid gap-x-10 gap-y-5 md:grid-cols-2">
								{(allTerms ? TERMS : TERMS.slice(0, 6)).map(([t, d]) => (
									<div key={t}>
										<dt className="font-semibold text-[#14233f]">{t.replace(/^./, (c) => c.toUpperCase())}</dt>
										<dd className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{d}</dd>
									</div>
								))}
							</dl>
							{!allTerms && (
								<button type="button" data-snapshot="open" onClick={() => setAllTerms(true)} className="mt-6 text-sm font-semibold text-[#1f4e9c] hover:underline">
									Show all {TERMS.length} terms
								</button>
							)}
						</Part>

						<Part id="faqs">
							<H2>Questions students ask</H2>
							<div className="max-w-[72ch] border-t border-slate-200">
								{FAQS.map(([q, a]) => (
									<FaqItem key={q} q={q} a={a} />
								))}
							</div>
						</Part>

						<Part id="contact">
							<H2 sub="Have questions about LBEF EduShield, coverage, claim documents or the reimbursement process? Our designated support team is here to guide students and parents through the insurance process.">
								Contact
							</H2>
							<div className="grid gap-5 md:grid-cols-2">
								<div className="rounded-2xl bg-[#1f4e9c] p-7 text-white">
									<p className="text-sm text-sky-100">Start here for any claim or question</p>
									<h3 className="mt-1 text-xl font-bold">LBEF Sanjeevani</h3>
									<ul className="mt-5 space-y-3">
										<li className="flex items-center gap-3">
											<Mail className="h-5 w-5 shrink-0" />
											<a href="mailto:sanjeevani@lbef.edu.np" className="hover:underline">sanjeevani@lbef.edu.np</a>
										</li>
										<li className="flex items-center gap-3">
											<Phone className="h-5 w-5 shrink-0" />
											<a href="tel:014544356" className="hover:underline">01-4544356</a>
										</li>
										<li className="flex items-center gap-3">
											<Building2 className="h-5 w-5 shrink-0" />
											<span>LBEF, Maitidevi, Kathmandu, Nepal</span>
										</li>
									</ul>
								</div>
								<div className="rounded-2xl bg-white p-7 ring-1 ring-slate-200">
									<p className="text-sm text-slate-500">Insurance partner, for claim status</p>
									<h3 className="mt-1 text-xl font-bold text-[#14233f]">Siddhartha Premier Insurance Limited</h3>
									<p className="mt-1 text-slate-700">
										<span className="font-semibold text-[#14233f]">Kailash Karki</span>, Branch Incharge
									</p>
									<ul className="mt-5 space-y-3 text-slate-700">
										<li className="flex items-center gap-3">
											<Phone className="h-5 w-5 shrink-0 text-[#1f4e9c]" />
											<span>
												<a href="tel:015329617" className="hover:underline">01-5329617</a> /{' '}
												<a href="tel:9851014898" className="hover:underline">9851014898</a>
											</span>
										</li>
										<li className="flex items-center gap-3">
											<Mail className="h-5 w-5 shrink-0 text-[#1f4e9c]" />
											<a href="mailto:kailash.karki@spil.com.np" className="break-all hover:underline">kailash.karki@spil.com.np</a>
										</li>
									</ul>
								</div>
							</div>
						</Part>
					</div>
				</div>
			</div>
		</>
	);
};

export default LbefShield;
