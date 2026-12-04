import { useState } from 'react';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import banner from '../../../assets/lbef-shield/banner.webp';
import decoration from '../../../assets/decoration.webp';
import { fadeUp } from '../../comp/animation';
import Seo from '../../../context/seo';
import { APP_URL } from '../../../constants';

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
	<ul className="space-y-2 mt-3">
		{items.map((item) => (
			<li key={item} className="flex gap-2 text-gray-700">
				<CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
				<span>{item}</span>
			</li>
		))}
	</ul>
);

const Note = ({ children }: { children: React.ReactNode }) => (
	<p className="mt-4 text-sm text-gray-600 bg-blue-50 border-l-4 border-blue-600 px-4 py-3 rounded-r">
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
				<h5 className="font-semibold text-gray-900 mt-6 mb-3">Permanent Partial Disability Benefit Schedule</h5>
				<div className="overflow-x-auto border border-gray-200 rounded-lg">
					<table className="w-full text-sm">
						<thead className="bg-blue-600 text-white">
							<tr>
								<th className="px-4 py-3 text-left w-14">S.N.</th>
								<th className="px-4 py-3 text-left">Nature of Disability</th>
								<th className="px-4 py-3 text-right">% of PTD Sum Insured Payable</th>
							</tr>
						</thead>
						<tbody>
							{PPD_SCHEDULE.map(([nature, pct], i) => (
								<tr key={nature} className={i % 2 ? 'bg-white' : 'bg-gray-50'}>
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
				<h5 className="font-semibold text-gray-900 mt-5 mb-3">Hospitalization benefit sublimits</h5>
				<div className="overflow-x-auto border border-gray-200 rounded-lg">
					<table className="w-full text-sm">
						<thead className="bg-blue-600 text-white">
							<tr>
								<th className="px-4 py-3 text-left">Expense</th>
								<th className="px-4 py-3 text-left">Policy limit</th>
							</tr>
						</thead>
						<tbody>
							{HOSPITAL_SUBLIMITS.map(([exp, lim], i) => (
								<tr key={exp} className={i % 2 ? 'bg-white' : 'bg-gray-50'}>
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
				<div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-5">
					<p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
						Additional Support from LBEF
					</p>
					<h5 className="text-lg font-bold text-gray-900 mt-1">Tuition Fee Waiver</h5>
					<p className="text-gray-700 mt-2 leading-relaxed">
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

const SectionHeading = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
	<div className="mb-8">
		<p className="text-sm font-semibold uppercase tracking-wider text-red-600 mb-2">{kicker}</p>
		<h2 className="text-2xl md:text-3xl font-bold text-gray-900">
			<span className="relative inline-block">
				<span className="relative z-10">{title}</span>
				<img
					src={decoration}
					alt=""
					className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-full h-2"
				/>
			</span>
		</h2>
		{sub && <p className="text-gray-600 mt-5 max-w-3xl">{sub}</p>}
	</div>
);

const Section = ({ id, children, className = '' }: { id?: string; children: React.ReactNode; className?: string }) => (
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

const KeyValueTable = ({ head, rows }: { head: [string, string]; rows: [string, string][] }) => (
	<div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
		<table className="w-full">
			<thead className="bg-blue-600 text-white">
				<tr>
					<th className="px-5 py-3 text-left font-semibold">{head[0]}</th>
					<th className="px-5 py-3 text-left font-semibold">{head[1]}</th>
				</tr>
			</thead>
			<tbody>
				{rows.map(([k, v], i) => (
					<tr key={k} className={i % 2 ? 'bg-white' : 'bg-gray-50'}>
						<td className="px-5 py-3.5 text-gray-900 font-medium align-top">{k}</td>
						<td className="px-5 py-3.5 text-gray-700">{v}</td>
					</tr>
				))}
			</tbody>
		</table>
	</div>
);

const BenefitCard = ({ benefit, open, onToggle }: { benefit: Benefit; open: boolean; onToggle: () => void }) => (
	<div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
		<button
			type="button"
			onClick={onToggle}
			aria-expanded={open}
			className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-gray-50 transition"
		>
			<span className="text-sm font-bold text-blue-600 w-10 shrink-0">{benefit.no}</span>
			<span className="flex-1">
				<span className="block font-semibold text-gray-900">{benefit.title}</span>
				{benefit.subtitle && <span className="block text-sm text-gray-500 mt-0.5">{benefit.subtitle}</span>}
			</span>
			<span className="hidden sm:inline-block text-sm font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">
				{benefit.limit}
			</span>
			<ChevronDown className={`w-5 h-5 text-gray-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
		</button>
		{open && (
			<div className="px-5 pb-6 pt-1 sm:pl-19">
				<span className="sm:hidden inline-block text-sm font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full mb-3">
					{benefit.limit}
				</span>
				{benefit.body}
			</div>
		)}
	</div>
);

const FaqItem = ({ q, a }: { q: string; a: string }) => {
	const [open, setOpen] = useState(false);
	return (
		<div className="border-b border-gray-200">
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				aria-expanded={open}
				className="w-full flex items-center justify-between gap-4 py-4 text-left"
			>
				<span className="font-semibold text-gray-900">{q}</span>
				<ChevronDown className={`w-5 h-5 text-gray-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
			</button>
			{open && <p className="pb-5 text-gray-700 leading-relaxed">{a}</p>}
		</div>
	);
};

const NAV = [
	['overview', 'Overview'],
	['coverage', 'Coverage'],
	['eligibility', 'Eligibility'],
	['waiting-periods', 'Waiting Periods'],
	['exclusions', 'Exclusions'],
	['claims', 'How to Claim'],
	['terms', 'Terms'],
	['faqs', 'FAQs'],
	['contact', 'Contact'],
];

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const LbefShield = () => {
	const [openBenefit, setOpenBenefit] = useState<string | null>('4.1');

	return (
		<>
			<Seo
				title="LBEF EduShield – Student Insurance | LBEF College Nepal"
				description="LBEF EduShield is a student insurance initiative by LBEF in collaboration with Siddhartha Premier Insurance Limited, providing financial protection against accidents, critical illness, hospitalization and more."
				url={`${APP_URL}/lbef-edushield`}
			/>

			<div className="bg-gray-50">
				{/* Hero banner */}
				<div className="w-full bg-white px-4 sm:px-6 lg:px-8 py-6">
					<img
						src={banner}
						alt="LBEF EduShield – Secure today. Evolve tomorrow. More than insurance. A support system for students."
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
							<SectionHeading kicker="About the initiative" title="What is LBEF EduShield?" />
							<p className="text-gray-700 leading-relaxed text-lg">
								LBEF EduShield is a student insurance initiative introduced by Lord Buddha Education Foundation
								(LBEF) in collaboration with <strong>Siddhartha Premier Insurance Limited (SPIL)</strong>,
								designed to provide financial protection to students and their families against specified
								unforeseen risks.
							</p>
							<p className="text-gray-700 leading-relaxed mt-4">
								Through this initiative, LBEF aims to support students and their families by helping reduce
								the financial burden associated with eligible insured events, according to the applicable
								insurance policy terms and conditions. LBEF EduShield reflects LBEF's commitment to student
								wellbeing, safety and a supportive learning environment, helping students focus on their
								education with greater peace of mind.
							</p>
						</div>
						<div className="md:col-span-2 grid grid-cols-2 gap-4">
							{[
								['Rs. 3 Lakh', 'Accidental death & PTD cover'],
								['Rs. 1 Lakh', 'Hospitalization & critical illness'],
								['24/7', 'Coverage across Nepal'],
								['12', 'Benefits in one plan'],
							].map(([big, small]) => (
								<div key={small} className="bg-white border border-gray-200 rounded-xl p-5 text-center">
									<p className="text-2xl md:text-3xl font-bold text-blue-600">{big}</p>
									<p className="text-sm text-gray-600 mt-1">{small}</p>
								</div>
							))}
						</div>
					</div>

					<div
						id="disclaimer"
						className="scroll-mt-28 mt-10 bg-white border border-gray-200 border-l-4 border-l-red-600 rounded-r-xl p-6"
					>
						<h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
							<AlertCircle className="w-5 h-5 text-red-600" /> Disclaimer
						</h3>
						<p className="text-gray-700 leading-relaxed">
							LBEF College pays the insurance premium to Siddhartha Premier Insurance Limited (SPIL) on
							behalf of its students under the SPIL Vidyarthi Surakshya Policy. LBEF College has no
							involvement or responsibility in the claim assessment or settlement process, which is handled
							directly by SPIL in accordance with the policy terms and conditions.
						</p>
						<p className="text-gray-700 mt-3">For further information, please refer to:</p>
						<div className="flex flex-wrap gap-3 mt-3">
							{DISCLAIMER_DOCS.map(([label, href]) => (
								<a
									key={href}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full transition"
								>
									<FileText className="w-4 h-4" /> {label}
								</a>
							))}
						</div>
					</div>
				</Section>

				{/* 2. Why it matters */}
				<Section className="bg-white">
					<SectionHeading
						kicker="Why LBEF EduShield matters"
						title="More than insurance. A support system for students."
						sub="Unexpected accidents, medical emergencies, and serious illnesses can create financial uncertainty and disrupt a student's education. LBEF EduShield reflects our commitment to student wellbeing by offering financial support during unforeseen circumstances, helping students stay focused on their educational journey."
					/>
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
						{PILLARS.map(({ icon: Icon, title, text }) => (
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

				{/* 3. Coverage overview */}
				<Section id="coverage">
					<SectionHeading
						kicker="What your LBEF EduShield covers"
						title="A range of benefits designed to support students"
						sub="LBEF EduShield offers multiple insurance coverage designed to provide financial support against different unexpected situations."
					/>
					<KeyValueTable head={['Coverage', 'Coverage limit']} rows={COVERAGE_OVERVIEW} />
					<Note>
						All benefit limits are subject to the policy's applicable conditions, sublimits, deductibles,
						eligibility requirements and exclusions.
					</Note>

					{/* 4. Detailed coverage */}
					<h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-14 mb-6">Detailed coverage</h3>
					<div className="space-y-3">
						{BENEFITS.map((b) => (
							<BenefitCard
								key={b.no}
								benefit={b}
								open={openBenefit === b.no}
								onToggle={() => setOpenBenefit(openBenefit === b.no ? null : b.no)}
							/>
						))}
					</div>
				</Section>

				{/* 5. Eligibility */}
				<Section id="eligibility" className="bg-white">
					<SectionHeading
						kicker="Eligibility criteria"
						title="Who is eligible for LBEF EduShield?"
						sub="LBEF EduShield is designed for students enrolled under the applicable group insurance arrangement."
					/>
					<KeyValueTable head={['Criteria', 'Eligibility requirements']} rows={ELIGIBILITY} />
					<h3 className="text-lg font-semibold text-gray-900 mt-8">Additional eligibility conditions</h3>
					<List items={ADDITIONAL_ELIGIBILITY} />
					<Note>
						The final eligibility of an individual student is subject to enrollment and inclusion in the policy
						schedule issued by the insurer.
					</Note>

					<h3 className="text-xl font-bold text-gray-900 mt-12 mb-2">Coverage availability</h3>
					<p className="text-gray-700">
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
					<p className="text-gray-600 mt-4 text-sm">
						Certain personal accident and critical illness benefits have worldwide territorial coverage, as
						specified in the policy.
					</p>
				</Section>

				{/* 6. Waiting periods */}
				<Section id="waiting-periods">
					<SectionHeading
						kicker="Waiting periods"
						title="Waiting Periods"
						sub="The waiting period starts from the date your insurance coverage begins. You can access each benefit only after completing its specified waiting period."
					/>
					<KeyValueTable head={['Benefit', 'Waiting Period']} rows={WAITING_PERIODS} />
					<Note>
						<span className="font-semibold">Note:</span> Benefits with no waiting period are available from the
						start of your insurance coverage, subject to the applicable terms and conditions.
					</Note>
				</Section>

				{/* 7. Exclusions */}
				<Section id="exclusions" className="bg-white">
					<SectionHeading
						kicker="Exclusions & limitations"
						title="What is not covered?"
						sub="Insurance coverage is subject to exclusions, waiting periods, deductibles, sublimits and other policy conditions."
					/>
					<div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
						<h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
							<AlertCircle className="w-5 h-5 text-red-600" /> Major exclusions include
						</h3>
						<ul className="grid md:grid-cols-2 gap-x-8 gap-y-2.5">
							{EXCLUSIONS.map((e) => (
								<li key={e} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
									<span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
									<span>{e}</span>
								</li>
							))}
						</ul>
						<p className="text-sm text-gray-500 mt-5">
							For the complete list of exclusions and limitations, please refer to the official insurance
							policy document.
						</p>
					</div>
				</Section>

				{/* 8. How to claim */}
				<Section id="claims">
					<SectionHeading
						kicker="How to claim insurance reimbursement"
						title="A simple step-by-step claim process"
						sub="If a student experiences an event covered by LBEF EduShield, the student or parent can initiate the reimbursement process with the assistance of LBEF's student support team."
					/>
					<ol className="grid md:grid-cols-5 gap-5">
						{CLAIM_STEPS.map((s, i) => (
							<li key={s.title} className="relative bg-white border border-gray-200 rounded-xl p-5">
								<span className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-3">
									{i + 1}
								</span>
								<h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
								<p className="text-sm text-gray-600 leading-relaxed">{s.text}</p>
							</li>
						))}
					</ol>
					<Note>
						<span className="font-semibold">Important:</span> Claims should be notified to Siddhartha Premier
						Insurance Limited within 30 days, as specified in the policy. The claim must be supported by the
						required documentation and will be assessed according to the insurer's policy terms.
					</Note>

					{/* 9. Required documents */}
					<h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-14 mb-2 flex items-center gap-2">
						<FileText className="w-6 h-6 text-blue-600" /> Documents you may need for an insurance claim
					</h3>
					<p className="text-gray-600 mb-6">
						Depending on the type of claim, students or parents may be required to submit the following
						documents.
					</p>
					<div className="grid md:grid-cols-2 gap-5">
						{REQUIRED_DOCS.map((d) => (
							<div key={d.title} className="border border-gray-200 rounded-xl p-6 bg-white">
								<h4 className="font-semibold text-gray-900">{d.title}</h4>
								<List items={d.items} />
							</div>
						))}
					</div>
					<p className="text-sm text-gray-500 mt-4">
						The final document requirements may differ according to the nature of the claim. Siddhartha Premier
						Insurance Limited may request additional supporting documents during claim assessment.
					</p>

					{/* 10. Processing time */}
					<h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-14 mb-4 flex items-center gap-2">
						<Clock className="w-6 h-6 text-blue-600" /> How long does it take to process a claim?
					</h3>
					<div className="grid md:grid-cols-2 gap-8">
						<div className="space-y-3 text-gray-700 leading-relaxed">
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
						<div className="bg-blue-50 rounded-xl p-6">
							<p className="font-semibold text-gray-900">To help avoid delays:</p>
							<List
								items={[
									'Submit all required documents together.',
									'Ensure that bills and reports are clear and readable.',
									'Provide accurate student and policy information.',
									'Respond promptly if the insurer requests additional documents.',
								]}
							/>
							<p className="text-sm text-gray-600 mt-4">
								LBEF's designated student insurance support team can assist students in communicating with the
								insurance company regarding claim updates.
							</p>
						</div>
					</div>
				</Section>

				{/* 11. Terms */}
				<Section id="terms" className="bg-white">
					<SectionHeading
						kicker="Terms & conditions"
						title="Important terms governing LBEF EduShield"
						sub="All benefits under LBEF EduShield are subject to the official insurance policy terms, conditions, definitions, exclusions and limitations. The following conditions apply:"
					/>
					<ol className="grid md:grid-cols-2 gap-x-10 gap-y-5">
						{TERMS.map(([t, d], i) => (
							<li key={t} className="flex gap-3">
								<span className="text-blue-600 font-bold w-6 shrink-0">{i + 1}.</span>
								<p className="text-gray-700 text-sm leading-relaxed">
									<span className="font-semibold text-gray-900">{t}:</span> {d}
								</p>
							</li>
						))}
					</ol>
				</Section>

				{/* 12. FAQs */}
				<Section id="faqs">
					<SectionHeading kicker="Frequently asked questions" title="LBEF EduShield FAQs" />
					<div className="max-w-4xl">
						{FAQS.map(([q, a]) => (
							<FaqItem key={q} q={q} a={a} />
						))}
					</div>
				</Section>

				{/* 13. Contact */}
				<Section id="contact" className="bg-white">
					<SectionHeading
						kicker="Contact for insurance support"
						title="We're here to help"
						sub="Have questions about LBEF EduShield, coverage, claim documents or the reimbursement process? Our designated support team is here to guide students and parents through the insurance process."
					/>
					<div className="grid md:grid-cols-2 gap-6">
						<div className="bg-blue-600 text-white rounded-xl p-7">
							<p className="text-sm uppercase tracking-wider text-blue-100 mb-1">LBEF EduShield Support</p>
							<h3 className="text-xl font-bold mb-5">LBEF Sanjeevani</h3>
							<ul className="space-y-3">
								<li className="flex items-center gap-3">
									<Mail className="w-5 h-5 shrink-0" />
									<a href="mailto:sanjeevani@lbef.edu.np" className="hover:underline">
										sanjeevani@lbef.edu.np
									</a>
								</li>
								<li className="flex items-center gap-3">
									<Phone className="w-5 h-5 shrink-0" />
									<a href="tel:014544356" className="hover:underline">
										01-4544356
									</a>
								</li>
								<li className="flex items-center gap-3">
									<Building2 className="w-5 h-5 shrink-0" />
									<span>LBEF, Maitidevi, Kathmandu, Nepal</span>
								</li>
							</ul>
						</div>
						<div className="bg-gray-50 border border-gray-200 rounded-xl p-7">
							<p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Insurance Partner</p>
							<h3 className="text-xl font-bold text-gray-900">Siddhartha Premier Insurance Limited</h3>
							<p className="text-gray-700 mt-1 mb-5">
								<span className="font-semibold text-gray-900">Kailash Karki</span>, Branch Incharge
							</p>
							<ul className="space-y-3 text-gray-700">
								<li className="flex items-center gap-3">
									<Phone className="w-5 h-5 shrink-0 text-blue-600" />
									<span>
										<a href="tel:015329617" className="hover:underline">
											01-5329617
										</a>{' '}
										/{' '}
										<a href="tel:9851014898" className="hover:underline">
											9851014898
										</a>
									</span>
								</li>
								<li className="flex items-center gap-3">
									<Mail className="w-5 h-5 shrink-0 text-blue-600" />
									<a href="mailto:kailash.karki@spil.com.np" className="hover:underline break-all">
										kailash.karki@spil.com.np
									</a>
								</li>
							</ul>
						</div>
					</div>
				</Section>
			</div>
		</>
	);
};

export default LbefShield;
