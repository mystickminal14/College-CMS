import type { LucideIcon } from 'lucide-react';
import { ClipboardList, Cookie, Cross, Handshake, Megaphone, Shirt, Star, Trophy, Users } from 'lucide-react';

/* Text follows the official proposal by LBEF Event Club (LBEF_Cup_Proposal_Print_CMYK_v3.pdf). */

const DOCS = '/docs/lbef-cup';
export const PROPOSAL_PDF = `${DOCS}/lbef-cup-2027-proposal.pdf`;
export const RULES_PDF = `${DOCS}/lbef-cup-2027-rules.pdf`;
export const FORM_PDF = `${DOCS}/lbef-cup-2027-registration-form.pdf`;
export const QR_DOWNLOAD = `${DOCS}/lbef-cup-2027-payment-qr.png`;

export const SECTIONS: [string, string][] = [
	['tournament', 'Tournament'],
	['prizes', 'Prizes'],
	['format', 'Format & schedule'],
	['dates', 'Dates'],
	['register', 'Register'],
	['payment', 'Payment'],
	['rules', 'Rules'],
	['venue', 'Venue'],
	['contact', 'Contact'],
];

export const GLANCE: { label: string; value: string; note: string }[] = [
	{ label: 'Total teams', value: '24', note: 'colleges competing' },
	{ label: 'Format', value: 'Cricsal', note: 'inter-college tournament' },
	{ label: 'Overs', value: '10', note: 'overs per side' },
	{ label: 'Eligibility', value: 'Grade 11 & 12', note: '+2 level students' },
	{ label: 'Registration fee', value: 'Rs. 7,500', note: 'per team' },
	{ label: 'Selection', value: 'First come', note: 'first served' },
	{ label: 'Team allocation', value: 'One team', note: 'per college' },
	{ label: 'Squad size', value: 'Up to 10', note: 'players' },
];

export const OBJECTIVES: { icon: LucideIcon; title: string; text: string }[] = [
	{ icon: Handshake, title: 'Sportsmanship', text: 'Teamwork, discipline and healthy competition.' },
	{ icon: Star, title: 'Talent platform', text: 'A stage for young cricketers to shine.' },
	{ icon: Megaphone, title: 'Leadership', text: 'Confidence and engagement beyond academics.' },
	{ icon: Users, title: 'Connections', text: 'Students and colleges coming together.' },
	{ icon: Trophy, title: 'Inclusion', text: 'Wider participation from many colleges.' },
];

export interface Stage {
	name: string;
	matches: number;
	setup: string;
	rule: string;
	day: string;
	/** Drawn as dots: this many groups, of this many teams, with this many going through. */
	groups: number;
	teams: number;
	through: number;
}

export const STAGES: Stage[] = [
	{
		name: 'Group stage',
		matches: 36,
		setup: '6 groups of 4 teams',
		rule: 'Each team plays the other teams in its group. The 6 group winners qualify.',
		day: 'Magh 11–14',
		groups: 6,
		teams: 4,
		through: 1,
	},
	{
		name: 'Super Six',
		matches: 6,
		setup: '2 groups of 3 teams',
		rule: 'Each team plays the other two in its group. The top 2 of each group qualify.',
		day: 'Magh 15',
		groups: 2,
		teams: 3,
		through: 2,
	},
	{
		name: 'Semi-finals',
		matches: 2,
		setup: 'Top 2 of each Super Six group',
		rule: 'The two winners go to the final.',
		day: 'Magh 15',
		groups: 2,
		teams: 2,
		through: 1,
	},
	{
		name: 'Final',
		matches: 1,
		setup: 'Two semi-final winners',
		rule: 'One match for the championship.',
		day: 'Magh 15',
		groups: 1,
		teams: 2,
		through: 1,
	},
];

export const FACILITIES: { icon: LucideIcon; title: string; text: string }[] = [
	{ icon: Shirt, title: 'Tournament jersey', text: 'Each player receives a jersey printed with their own college name.' },
	{ icon: Cookie, title: 'One-time snacks', text: 'Snacks provided once on each match day.' },
	{ icon: Cross, title: 'First aid', text: 'Medical support at the venue throughout the tournament.' },
	{ icon: ClipboardList, title: 'Event coordination', text: 'Reporting, schedules and on-ground operations.' },
];

export const BENEFITS: { title: string; items: string[] }[] = [
	{
		title: 'For players',
		items: [
			'Showcase cricketing skills against players from other colleges',
			'Build teamwork, leadership, discipline and decision-making',
			'Recognition through match awards and tournament honours',
			'Exposure through tournament coverage and broadcasting',
		],
	},
	{
		title: 'For colleges',
		items: [
			'Showcase your institution through student sports',
			'Visibility via tournament promotions and media coverage',
			'Stronger relationships with other institutions',
			"Celebrate students' sporting achievements",
		],
	},
];

export const DATES: { iso: string; date: string; bs: string; title: string; text: string; main?: boolean }[] = [
	{
		iso: '2027-01-04',
		date: 'Monday, 4 January 2027',
		bs: 'Paush 20',
		title: 'Registration deadline',
		text: 'Last date to submit the registration form, required documents and fee.',
	},
	{
		iso: '2027-01-17',
		date: 'Sunday, 17 January 2027',
		bs: 'Magh 3',
		title: 'Tie-sheet draw with team captains',
		text: 'LBEF College, 11:00 AM. Groups, fixtures, timings, player verification, rules and match-day briefing.',
	},
	{
		iso: '2027-01-18',
		date: 'Monday, 18 January 2027',
		bs: 'Magh 4',
		title: 'Press meet and trophy unveiling',
		text: 'LBEF College, 11:00 AM. Formal announcement of LBEF Cup and event details for the media.',
	},
	{
		iso: '2027-01-25',
		date: '25–29 January 2027',
		bs: 'Magh 11–15',
		title: 'Tournament match days',
		text: 'Royal Sports Park, Budhanilkantha, from 8:00 AM.',
		main: true,
	},
	{
		iso: '2027-01-31',
		date: 'Sunday, 31 January 2027',
		bs: 'Magh 17',
		title: 'Award distribution ceremony',
		text: 'LBEF College, from 11:00 AM onwards. College representatives, coaches, players and guests welcome.',
	},
];

export const STEPS: { title: string; text: string }[] = [
	{ title: 'Express interest', text: 'Contact LBEF Event Club to confirm slot availability.' },
	{ title: 'Submit the form', text: 'Complete the Team Registration Form with the required documents.' },
	{ title: 'Pay Rs. 7,500/-', text: 'Registration fee per team, payable by QR.' },
	{ title: 'Get confirmed', text: 'Slots are allotted in order of completed registrations.' },
];

export const DOCUMENTS: string[] = [
	"Participation letter on the college's official letterhead, signed by the Principal or an authorised representative",
	'Completed Team Registration Form',
	'List containing the names and necessary details of all registered players',
	'Copies of valid college ID cards or other documents confirming the enrolment of all registered players',
	'Name, designation and contact number of the responsible college representative',
	'Proof of registration fee payment (QR payment receipt)',
];

export const DOWNLOADS: { title: string; note: string; href: string }[] = [
	{ title: 'Team Registration Form', note: 'PDF, 3 pages, with payment QR and checklist', href: FORM_PDF },
	{ title: 'Rules and Regulations', note: 'PDF, 2 pages, sign and return with the form', href: RULES_PDF },
	{ title: 'Official Tournament Proposal', note: 'PDF, 12 pages', href: PROPOSAL_PDF },
];

export const PAYMENT_STEPS: { title: string; text: string }[] = [
	{ title: 'Scan the QR', text: 'Use a Fonepay member mobile banking app, digital wallet or UnionPay app.' },
	{ title: 'Pay Rs. 7,500/-', text: 'The code does not fill in the amount, so enter 7,500 yourself.' },
	{ title: 'Check before you confirm', text: 'The merchant name must be LBEF Campus and the amount Rs. 7,500.' },
	{ title: 'Keep the receipt', text: 'Save the payment receipt and note the transaction number.' },
	{ title: 'Attach the proof', text: 'Add the payment proof to your registration form.' },
];

/** The 25 official rules, word for word and with their official numbers, grouped by subject for reading. */
export const RULES: { title: string; rules: [number, string][] }[] = [
	{
		title: 'Teams and players',
		rules: [
			[1, 'Each captain shall nominate 8 players and a maximum of 2 substitute fielders in writing to the match umpires before the toss. No player from the playing 8 may be changed after nomination without the consent of the opposing captain.'],
			[5, 'If a fielder is injured during the match, a substitute fielder will be permitted. The substitute will not be allowed to bat or bowl. If an injured fielder has not completed their over before leaving the field, another bowler may complete the remaining over. However, no bowler may bowl two consecutive overs or parts thereof.'],
			[11, 'All teams must report at least one hour before the scheduled match time.'],
			[19, 'The organisers will provide water, balls, playing kits and refreshments.'],
			[20, 'Each team must submit a written list of 10 players on its official letterhead, duly verified by the CEO, Manager or HRD.'],
		],
	},
	{
		title: 'Bowling, extras and dismissals',
		rules: [
			[2, 'A maximum of one bowler can bowl a maximum of two overs. Wicketkeepers are also allowed to bowl.'],
			[3, 'A wide and a no-ball shall count as one extra run for the batting side, and an additional ball shall be bowled.'],
			[4, 'If seven wickets fall before the completion of 10 overs, the innings shall be completed.'],
			[6, 'LBW shall not apply.'],
			[12, 'Every no-ball will result in a free hit.'],
			[17, "If a delivered ball bounces more than once, rolls along the ground, or pitches wholly or partially outside the pitch before reaching the striker's popping crease, the umpire shall call and signal a no-ball, provided the ball has not previously touched the bat or the striker's person."],
			[22, 'Mankading rules will not apply.'],
		],
	},
	{
		title: 'Nets and boundaries',
		rules: [
			[7, 'If the ball touches the top or side net and is caught by a fielder, it will be considered not out.'],
			[8, 'Boundaries shall apply only to the straight boundary. All other boundaries will be determined according to indoor cricket rules.'],
			[9, 'If the ball touches the side net and goes straight to the boundary, it will not be considered a four. If the ball touches the top net and goes to the straight boundary, it will be considered a six. Overthrow boundaries are not allowed; only physical runs will be counted.'],
			[18, 'While playing a straight shot, if the ball directly hits the orange-coloured pole, it will be considered a six.'],
		],
	},
	{
		title: 'Points, qualification and tie-breaks',
		rules: [
			[14, 'Points System: Win – 2 points; Loss – 0 points.'],
			[15, 'A total of 24 teams will be divided into 6 groups. The top team from each group will qualify for the next round, known as the Super Six. The Super Six will be divided into 2 groups, with the top two teams from each group qualifying for the semi-finals.'],
			[23, 'Tie-Breaking Rules: League Round – If a match is tied, a single Super Over will be played. If the Super Over is also tied, both teams will share one point each. Semi-Final and Final – Super Overs will continue until a winner is determined.'],
		],
	},
	{
		title: 'Umpires, protests and conduct',
		rules: [
			[10, 'Umpires shall be the sole judges of fair and unfair play.'],
			[13, "The umpire's decision shall be final and binding."],
			[16, 'Matches will be played according to ICC rules, subject to the specific tournament rules and regulations.'],
			[21, "If a protest is lodged against any player, the protesting team must provide supporting evidence. A protest fee of NPR 10,000 must be submitted. The fee will be refunded if the protest is proven valid; otherwise, it will be deposited into the organiser's account."],
			[24, "If a team fails to continue playing within 5 minutes after the umpire's decision, the opposing team will be declared the winner."],
			[25, 'A TV umpire will be available for checking run-outs, stumpings and boundary decisions.'],
		],
	},
];

export const CONTACTS: { name: string; role: string; phone: string }[] = [
	{ name: 'Mr. Nabin Majhi', role: 'Project Lead', phone: '9810341593' },
	{ name: 'Mr. Aman Kumar Shah', role: 'President, LBEF Event Club', phone: '9766879053' },
	{ name: 'Mr. Maruf Khan', role: 'SRC President', phone: '9846897548' },
	{ name: 'Ms. Puja Gupta', role: 'Event Manager', phone: '9712605125' },
];
