/* Blue #1B5FAA, red #E31B23 and pale blue #EEF4FC are taken from the campaign artwork. */
export const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
export const ANCHOR = 'scroll-mt-28 xl:scroll-mt-40';
export const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B5FAA]';

const BUTTON = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
export const RED = `${BUTTON} bg-[#E31B23] text-white hover:bg-[#BD141B] focus-visible:ring-[#1B5FAA]`;
export const OUTLINE = `${BUTTON} bg-white text-[#1B5FAA] ring-1 ring-inset ring-[#1B5FAA] hover:bg-[#EEF4FC] focus-visible:ring-2 focus-visible:ring-[#1B5FAA]`;
/** For blue backgrounds. */
export const WHITE = `${BUTTON} bg-white text-[#1B5FAA] hover:bg-[#EEF4FC] focus-visible:ring-white focus-visible:ring-offset-[#1B5FAA]`;
export const GHOST = `${BUTTON} text-white ring-1 ring-inset ring-white/70 hover:bg-white hover:text-[#1B5FAA] focus-visible:ring-white focus-visible:ring-offset-[#1B5FAA]`;
