import { differenceInCalendarDays, format, isValid, parse } from "date-fns";
import type { EventModel } from "../model/CalenderModel";
import { FALLBACK_COLOR, categoryColor } from "../config/eventColors";

/** "2026-12-12", "2026-12-12 10:00:00" or any date string → that calendar day at local midnight */
export const toDay = (s?: string): Date | null => {
  if (!s) return null;
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s);
  if (!isValid(d)) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

export const eventStart = (e: EventModel) => toDay(e.startDate);
export const eventEnd = (e: EventModel) => toDay(e.endDate) ?? toDay(e.startDate);

/** the event is on (or spans) this day */
export const isOnDay = (e: EventModel, day: Date) => {
  const s = eventStart(e);
  const en = eventEnd(e);
  return !!s && !!en && day >= s && day <= en;
};

/** Edusys sends colour names ("Blue"); the browser's pure named colours are harsh, so the usual ones get softer shades */
const SOFT: Record<string, string> = {
  blue: "#2563eb", green: "#16a34a", red: "#dc2626", orange: "#ea580c", purple: "#9333ea", violet: "#7c3aed",
  yellow: "#ca8a04", pink: "#db2777", teal: "#0d9488", cyan: "#0891b2", brown: "#92400e", gray: "#64748b", grey: "#64748b",
  black: "#334155", navy: "#1e3a8a", maroon: "#7a1022", indigo: "#4f46e5", sky: "#0284c7", lime: "#65a30d",
};
/** the event's colour: its category's colour (config/eventColors.ts), else the colour Edusys sent, else the fallback */
export const eventColor = (e: EventModel) => {
  const byCategory = categoryColor(e.category) ?? categoryColor(e.eventType);
  if (byCategory) return byCategory;
  const c = e.colorCode?.trim();
  return (c && SOFT[c.toLowerCase()]) || c || FALLBACK_COLOR;
};

/** the label shown for the event's category */
export const eventCategory = (e: EventModel) => e.category ?? e.eventType ?? (e.source === "evolve" ? "Evolve event" : "College event");

/** the event colour as text: lifted towards white on dark backgrounds so dark colours stay readable */
export const eventInk = (e: EventModel, dark: boolean) => (dark ? `color-mix(in srgb, ${eventColor(e)} 55%, white)` : eventColor(e));

/** "14:30:00" → "2:30 PM"; anything that is not a 24-hour time is shown as it came */
export const showTime = (t?: string) => {
  // Edusys sends 00:00:00 when the event has no set time
  if (!t || /^0{1,2}:00(:00)?$/.test(t.trim())) return "";
  if (/[ap]m/i.test(t)) return t.trim();
  const d = parse(t.trim().slice(0, 5), "HH:mm", new Date());
  return isValid(d) ? format(d, "h:mm a") : t;
};

export const timeRange = (e: EventModel) => {
  const a = showTime(e.startTime);
  const b = showTime(e.endTime);
  return a && b ? `${a} – ${b}` : a || b;
};

/** "Today", "Tomorrow", "In 5 days", "Ongoing", "Yesterday", "3 days ago" */
export const relativeLabel = (e: EventModel, today = new Date()) => {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const s = eventStart(e);
  const en = eventEnd(e);
  if (!s || !en) return "";
  if (t >= s && t <= en) return s.getTime() === en.getTime() ? "Today" : "Ongoing";
  const n = differenceInCalendarDays(s, t);
  if (n === 1) return "Tomorrow";
  if (n > 1) return `In ${n} days`;
  const ago = differenceInCalendarDays(t, en);
  return ago === 1 ? "Yesterday" : `${ago} days ago`;
};

/**
 * The event happening today, or else the soonest one ahead.
 * `days` is 0 for today/ongoing, otherwise the whole days until it starts.
 */
export const findNextEvent = (events: EventModel[], today: Date) => {
  let best: { event: EventModel; days: number; start: Date } | null = null;
  for (const e of events) {
    const s = eventStart(e);
    const en = eventEnd(e);
    if (!s || !en || en < today) continue;
    const days = Math.max(0, differenceInCalendarDays(s, today));
    if (!best || days < best.days || (days === best.days && s < best.start)) best = { event: e, days, start: s };
  }
  return best;
};

/** one copy of each event (the months overlap when an event spans two of them) */
export const uniqueEvents = (lists: EventModel[][]) => {
  const seen = new Set<string>();
  return lists.flat().filter((e) => {
    const k = `${e.source ?? "edusys"}|${e.eventId ?? e.eventName}|${e.startDate}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

/** events that have not ended yet, soonest first, each with the whole days until it starts (0 = today/ongoing) */
export const upcomingEvents = (events: EventModel[], today: Date, limit = 4) =>
  events
    .map((event) => ({ event, start: eventStart(event), end: eventEnd(event) }))
    .filter((x): x is { event: EventModel; start: Date; end: Date } => !!x.start && !!x.end && x.end >= today)
    .map((x) => ({ ...x, days: Math.max(0, differenceInCalendarDays(x.start, today)) }))
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, limit);

/** distinct, readable colours for when two events would otherwise share one */
const PALETTE = ["#2563eb", "#059669", "#7c3aed", "#d97706", "#e11d48", "#0891b2", "#ea580c", "#c026d3", "#0d9488", "#4f46e5", "#65a30d", "#db2777"];
export const eventKey = (e: EventModel) => `${e.source ?? "edusys"}|${e.eventId ?? e.eventName}|${e.startDate}`;

/**
 * Gives each event its own colour: an event keeps its Edusys colour unless an earlier event
 * already has it, then it takes the next unused colour. Returns the events with `colorCode` set.
 */
export const withDistinctColors = (events: EventModel[]) => {
  const sorted = [...events].sort((a, b) => (eventStart(a)?.getTime() ?? 0) - (eventStart(b)?.getTime() ?? 0));
  const used = new Set<string>();
  const byKey = new Map<string, string>();
  for (const e of sorted) {
    let c = eventColor(e).toLowerCase();
    if (used.has(c)) c = PALETTE.find((p) => !used.has(p)) ?? c;
    used.add(c);
    byKey.set(eventKey(e), c);
  }
  return (list: EventModel[]) => list.map((e) => ({ ...e, colorCode: byKey.get(eventKey(e)) ?? e.colorCode }));
};

/** "14:30:00" → minutes after midnight; null when the event has no set time */
export const minutesOf = (t?: string) => {
  if (!t || /^0{1,2}:00(:00)?$/.test(t.trim())) return null;
  const m = t.trim().match(/^(\d{1,2}):(\d{2})/);
  return m ? +m[1] * 60 + +m[2] : null;
};

/** starts and ends on the same day at set times (so it can sit in the week/day time grid) */
export const isTimed = (e: EventModel) => {
  const s = eventStart(e);
  const en = eventEnd(e);
  return !!s && !!en && s.getTime() === en.getTime() && minutesOf(e.startTime) !== null;
};

/** sorted for a day list: all-day and multi-day first, then by start time */
export const byTime = (a: EventModel, b: EventModel) =>
  (isTimed(a) ? minutesOf(a.startTime)! : -1) - (isTimed(b) ? minutesOf(b.startTime)! : -1) ||
  (eventStart(a)?.getTime() ?? 0) - (eventStart(b)?.getTime() ?? 0);
