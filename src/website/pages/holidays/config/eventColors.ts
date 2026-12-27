/**
 * Calendar colours, by event category.
 *
 * Every event on the calendar is painted by its category, so the same kind of event always has the
 * same colour. Change a colour here and it changes everywhere: the month grid, the week and day
 * views, the agenda, "Coming up" and the event details.
 *
 * - Evolve events use their Evolve category (the names below match the Evolve categories).
 * - Edusys events use their event type if it is listed here; otherwise the colour Edusys sends.
 * - Anything else gets FALLBACK_COLOR.
 *
 * Keys are matched without regard to case, spacing or "&" / "and".
 */
export const CATEGORY_COLORS: Record<string, string> = {
  // ── Evolve categories ──
  "Academic Enrichment": "#2563eb",
  "Technology & Innovation": "#7c3aed",
  "Career & Professional Development": "#0f766e",
  "Clubs & Leadership": "#ca8a04",
  "Sports & Wellness": "#16a34a",
  "Arts & Culture": "#ea580c",
  "Community Engagement": "#e11d48",
  "Entrepreneurship": "#0891b2",
  "International Exposure": "#9f1239",
  "Institutional Contribution": "#64748b",
  "Class Attendance": "#0284c7",

  // ── Edusys event types ──
  "Holiday": "#dc2626",
  "Exam": "#9333ea",
  "Examination": "#9333ea",
  "Seminar": "#2563eb",
  "Workshop": "#7c3aed",
  "Meeting": "#475569",
  "Sports": "#16a34a",
  "Cultural": "#ea580c",
};

/** used when an event's category is not listed and it brings no colour of its own */
export const FALLBACK_COLOR = "#2563eb";

/** how each source is labelled and marked on the calendar */
export const SOURCE_STYLE = {
  edusys: { label: "College", color: "#1e3a8a" },
  evolve: { label: "Evolve", color: "#b8860b" },
} as const;

const norm = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "");
const LOOKUP = new Map(Object.entries(CATEGORY_COLORS).map(([k, v]) => [norm(k), v]));

/** the colour set above for this category, or undefined if it is not listed */
export const categoryColor = (category?: string | null) => (category ? LOOKUP.get(norm(category)) : undefined);
