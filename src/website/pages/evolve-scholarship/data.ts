/* Text follows "Landing Page.docx", the official content for the scholarship. */

/**
 * The Edusanjal application page. Paste the full https:// address here once Edusanjal publishes it.
 * While it is empty, every Apply button leads to the "How to apply" section, which gives the LBEF contacts.
 */
export const EDUSANJAL_APPLY_URL: string = '';

/** End of 14 January 2027 in Nepal. The countdown and the Apply buttons stop here. */
export const DEADLINE = Date.parse('2027-01-14T23:59:59+05:45');

export const EMAIL = 'study@lbef.edu.np';
export const PHONES: { label: string; href: string }[] = [
	{ label: '9801110200', href: 'tel:+9779801110200' },
	{ label: '9801110600', href: 'tel:+9779801110600' },
	{ label: '01-4544356', href: 'tel:+97714544356' },
];

export const SECTIONS: [string, string][] = [
	['highlights', 'Highlights'],
	['coverage', 'What is covered'],
	['dates', 'Dates'],
	['programme', 'Programme'],
	['eligibility', 'Who can apply'],
	['apply', 'How to apply'],
	['terms', 'Terms'],
	['faq', 'FAQ'],
];

export const GLANCE: [string, string][] = [
	['Scholarship', 'Evolve Scholarship – Edusanjal x LBEF'],
	['Available seats', '3 Full Scholarships'],
	['Value', 'NPR 7,90,000 Each'],
	['Programme', 'BSc (Hons) IT'],
	['Duration', '3 Years'],
	['Intake', 'Spring 2027'],
	['Application fee', 'Free'],
	['Application deadline', '14 January 2027'],
];

export const STEPS: { title: string; text: string }[] = [
	{ title: 'Apply Online', text: 'Submit your details through the official Edusanjal scholarship application page. Application is completely free.' },
	{ title: 'Attend the Interview', text: 'LBEF interviews eligible applicants.' },
	{
		title: 'Receive Your Award Letter',
		text: 'The three selected students receive a written scholarship award letter outlining the fees covered and conditions for maintaining the scholarship.',
	},
];

export const TERMS: { title: string; text: string }[] = [
	{ title: 'What is offered', text: 'Three full scholarships are offered for BSc (Hons) IT, Spring Intake 2027 only.' },
	{ title: 'Fees covered', text: 'Each covers admission fees and college fees for the complete course.' },
	{ title: 'Fees you pay', text: 'University registration and examination fees are paid by the student.' },
	{ title: 'Selection', text: 'LBEF interviews applicants and selects the winners.' },
	{ title: 'Award letter', text: 'Each winner receives a written award letter with the fees covered and the conditions for keeping the scholarship.' },
	{ title: 'Application fee', text: 'No fee is charged to apply.' },
	{ title: 'Your details', text: 'Edusanjal shares applicant details with LBEF only with the student’s consent.' },
];

export const FAQS: { title: string; text: string }[] = [
	{ title: 'Is there a fee to apply?', text: 'No. Applying for the scholarship is completely free.' },
	{
		title: 'Does the full scholarship cover everything?',
		text: 'It covers admission fees and college fees. Students must pay university registration and examination fees.',
	},
	{ title: 'Which programme is it for?', text: 'BSc (Hons) IT only.' },
	{ title: 'How are winners selected?', text: 'LBEF interviews eligible applicants and selects the three winners.' },
	{
		title: 'Can I still join LBEF if I am not selected?',
		text: 'Yes. Students can apply for admission through the usual admission process. Edusanjal can provide counselling on the next steps.',
	},
	{ title: 'How long does the scholarship last?', text: 'For the complete course, subject to the conditions in the award letter.' },
	{
		title: 'What happens after submitting my details?',
		text: 'Edusanjal contacts applicants first. With the student’s consent, applicant details are shared with LBEF.',
	},
];
