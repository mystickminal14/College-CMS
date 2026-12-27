import React, { useEffect, useMemo, useState } from "react";
import {
  addDays, addMonths, endOfMonth, endOfWeek, format, isSameDay, isSameMonth,
  startOfMonth, startOfToday, startOfWeek, subMonths,
} from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin, RefreshCw, User, X } from "lucide-react";

import Seo from "../../../context/seo";
import { APP_URL } from "../../../constants";
import HeroTitleWithGif from "../../../components/AnimatedTitleWithGif";
import { MorphoButterfly } from "../../../components/FlyingButterfly";
import { useCalendarEvents } from "./hook/useCalendarEvents";
import type { EventModel } from "./model/CalenderModel";
import { SOURCE_STYLE } from "./config/eventColors";
import {
  byTime, eventCategory, eventColor, eventEnd, eventKey, eventStart, isOnDay, relativeLabel, timeRange, upcomingEvents,
} from "./utils/calendarUtils";

type Source = "all" | "edusys" | "evolve";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "Monday, 15 December 2026", or "15 – 17 December 2026" for a multi-day event */
const dateSpan = (e: EventModel) => {
  const s = eventStart(e);
  const en = eventEnd(e);
  if (!s) return "";
  if (!en || en.getTime() === s.getTime()) return format(s, "EEEE, d MMMM yyyy");
  return s.getMonth() === en.getMonth() ? `${format(s, "d")} – ${format(en, "d MMMM yyyy")}` : `${format(s, "d MMM")} – ${format(en, "d MMM yyyy")}`;
};

/** "College" (Edusys) or "Evolve", so visitors can tell where an event comes from */
const SourceBadge = ({ event }: { event: EventModel }) => {
  const s = SOURCE_STYLE[event.source ?? "edusys"];
  return (
    <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-gray-600 ring-1 ring-gray-200">
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.color }} aria-hidden />
      {s.label}
    </span>
  );
};

/* ───────────────────────── event details ───────────────────────── */
const EventDetails = ({ event, onClose }: { event: EventModel; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const color = eventColor(event);
  const time = timeRange(event);
  const rel = relativeLabel(event);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      onClick={onClose} role="dialog" aria-modal="true" aria-label={event.eventName ?? "Event details"}>
      <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white text-gray-900 shadow-2xl sm:rounded-2xl">
        <div className="relative overflow-hidden px-5 pb-5 pt-6 text-white sm:px-6"
          style={{ background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 70%, black))` }}>
          {event.source === "evolve" && (
            <MorphoButterfly size={110} className="pointer-events-none absolute -bottom-6 right-6 opacity-20" />
          )}
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full p-1.5 hover:bg-white/20">
            <X className="h-5 w-5" />
          </button>
          <p className="relative pr-8 text-sm font-medium text-white/85">
            {eventCategory(event)} · {SOURCE_STYLE[event.source ?? "edusys"].label}{event.eventCode ? ` · ${event.eventCode}` : ""}
          </p>
          <h2 className="relative mt-1 pr-8 text-xl font-bold leading-snug">{event.eventName ?? "Untitled event"}</h2>
          {rel && <span className="relative mt-3 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">{rel}</span>}
        </div>

        <div className="space-y-5 px-5 py-5 text-sm sm:px-6">
          <div className="space-y-2 text-gray-700">
            <p className="flex items-start gap-2.5"><CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{dateSpan(event)}</p>
            <p className="flex items-start gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{time || "All day"}</p>
            {event.location && <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{event.location}</p>}
            {(event.organizedBy || event.organizerName) && (
              <p className="flex items-start gap-2.5"><User className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{event.organizedBy || event.organizerName}</p>
            )}
          </div>
          {(event.summary || event.description) && (
            <div className="space-y-2 leading-relaxed">
              {event.summary && <p className="font-medium">{event.summary}</p>}
              {event.description && <p className="whitespace-pre-line text-gray-600">{event.description}</p>}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ───────────────────────── one event in a list ───────────────────────── */
const EventRow = ({ event, onOpen }: { event: EventModel; onOpen: (e: EventModel) => void }) => {
  const color = eventColor(event);
  const time = timeRange(event);
  const rel = relativeLabel(event);
  const past = /ago|Yesterday/.test(rel);
  return (
    <button type="button" onClick={() => onOpen(event)}
      className={`relative flex w-full overflow-hidden rounded-xl bg-white text-left ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${past ? "opacity-70" : ""}`}>
      <span className="w-1.5 shrink-0" style={{ backgroundColor: color }} aria-hidden />
      <div className="min-w-0 flex-1 p-3.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-semibold leading-snug text-gray-900">{event.eventName ?? "Untitled event"}</h3>
          {rel && (
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${rel === "Today" || rel === "Ongoing"
              ? "bg-blue-600 text-white" : past ? "bg-gray-100 text-gray-500" : "bg-amber-50 text-amber-800"}`}>
              {rel}
            </span>
          )}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{time || "All day"}</span>
          {event.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{event.location}</span>}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold"
            style={{ color, backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)` }}>
            {eventCategory(event)}
          </span>
          <SourceBadge event={event} />
        </div>
      </div>
    </button>
  );
};

/* ───────────────────────── the page ───────────────────────── */
const HolidayWebPlanner: React.FC = () => {
  const today = startOfToday();
  const [month, setMonth] = useState(() => startOfMonth(today));
  const [selected, setSelected] = useState(today);
  const [dir, setDir] = useState<1 | -1>(1);
  const [source, setSource] = useState<Source>("all");
  const [open, setOpen] = useState<EventModel | null>(null);

  // the visible grid, plus three months ahead for "Coming up"
  const gridStart = startOfWeek(startOfMonth(month));
  const gridEnd = endOfWeek(endOfMonth(month));
  const ahead = endOfMonth(addMonths(today, 2));
  const { events: all, isLoading, isFetching, edusysError, evolveError, refetch } = useCalendarEvents(
    gridStart < today ? gridStart : today,
    gridEnd > ahead ? gridEnd : ahead,
  );

  const counts = useMemo(() => {
    const inMonth = all.filter((e) => { const s = eventStart(e), en = eventEnd(e); return s && en && en >= startOfMonth(month) && s <= endOfMonth(month); });
    return { all: inMonth.length, edusys: inMonth.filter((e) => e.source !== "evolve").length, evolve: inMonth.filter((e) => e.source === "evolve").length };
  }, [all, month]);
  const events = useMemo(() => (source === "all" ? all : all.filter((e) => (e.source ?? "edusys") === source)), [all, source]);
  const dayList = useMemo(() => events.filter((e) => isOnDay(e, selected)).sort(byTime), [events, selected]);
  const todayKey = today.getTime();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const coming = useMemo(() => upcomingEvents(events, today, 5), [events, todayKey]);

  const days: Date[] = [];
  for (let d = gridStart; d <= gridEnd; d = addDays(d, 1)) days.push(d);

  const go = (n: 1 | -1) => { setDir(n); setMonth((m) => (n > 0 ? addMonths(m, 1) : subMonths(m, 1))); };
  const goToday = () => { setDir(month > today ? -1 : 1); setMonth(startOfMonth(today)); setSelected(today); };
  const pick = (d: Date) => { setSelected(d); if (!isSameMonth(d, month)) { setDir(d > month ? 1 : -1); setMonth(startOfMonth(d)); } };

  const chips: { id: Source; label: string; color?: string; n: number }[] = [
    { id: "all", label: "All events", n: counts.all },
    { id: "edusys", label: SOURCE_STYLE.edusys.label, color: SOURCE_STYLE.edusys.color, n: counts.edusys },
    { id: "evolve", label: SOURCE_STYLE.evolve.label, color: SOURCE_STYLE.evolve.color, n: counts.evolve },
  ];

  return (
    <>
      <Seo
        title="Academic Calendar & Events | LBEF College Nepal"
        description="View the official calendar of LBEF College Nepal: holidays, examinations, college events and LBEF Evolve activities, all in one place."
        url={`${APP_URL}/events/`}
      />

      <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
        <HeroTitleWithGif
          title="Institutional Calendar"
          highlightedText="Calendar"
          subtitle="College events, holidays and LBEF Evolve activities in one calendar. Stay prepared, take part, and make the most of every opportunity throughout the academic year."
          badgeText="Events & Holidays"
        />

        <div className="mx-auto max-w-7xl px-3 pb-16 sm:px-4">
          {/* toolbar */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous month"
                className="rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 transition hover:border-gray-300 hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next month"
                className="rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 transition hover:border-gray-300 hover:bg-gray-50"><ChevronRight className="h-4 w-4" /></button>
              <h2 className="ml-1 min-w-[10ch] text-xl font-bold text-gray-900 sm:text-2xl">{format(month, "MMMM yyyy")}</h2>
              <button type="button" onClick={goToday}
                className="ml-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">Today</button>
              {isFetching && !isLoading && <RefreshCw className="h-4 w-4 animate-spin text-gray-400" aria-label="Updating" />}
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Show events from">
              {chips.map((c) => (
                <button key={c.id} type="button" role="tab" aria-selected={source === c.id} onClick={() => setSource(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${source === c.id
                    ? "bg-blue-600 text-white shadow-sm" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"}`}>
                  {c.color && <span className="h-2 w-2 rounded-full ring-1 ring-white/60" style={{ backgroundColor: c.color }} />}
                  {c.label}
                  <span className={`rounded-full px-1.5 text-xs tabular-nums ${source === c.id ? "bg-white/20" : "bg-gray-100 text-gray-500"}`}>{c.n}</span>
                </button>
              ))}
            </div>
          </div>

          {(edusysError || evolveError) && (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
              <span>
                {edusysError && evolveError ? "The calendar could not be loaded right now."
                  : edusysError ? "College events could not be loaded right now; Evolve events are shown."
                  : "Evolve events could not be loaded right now; college events are shown."}
              </span>
              <button type="button" onClick={refetch} className="shrink-0 font-semibold underline">Try again</button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {/* ── the month ── */}
            <div className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-lg sm:p-4">
                <MorphoButterfly size={260} className="pointer-events-none absolute -bottom-10 -right-10 opacity-[0.06]" />
                <div className="grid grid-cols-7 rounded-lg bg-gray-50 py-2.5 text-center">
                  {WEEKDAYS.map((w, i) => (
                    <div key={w} className={`text-xs font-semibold uppercase tracking-wider ${i === 6 ? "text-red-600" : "text-gray-500"}`}>{w}</div>
                  ))}
                </div>

                {isLoading ? (
                  <div className="grid h-[420px] place-items-center">
                    <div className="flex flex-col items-center gap-3 text-gray-500">
                      <MorphoButterfly size={56} className="animate-pulse" />
                      <p className="text-sm font-medium">Loading calendar…</p>
                    </div>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div key={month.toISOString()}
                      initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }}
                      transition={{ duration: 0.25 }}
                      className="relative mt-2 grid grid-cols-7 gap-1">
                      {days.map((day) => {
                        const list = events.filter((e) => isOnDay(e, day)).sort(byTime);
                        const inMonth = isSameMonth(day, month);
                        const isToday = isSameDay(day, today);
                        const isSel = isSameDay(day, selected);
                        return (
                          <button key={day.toISOString()} type="button" onClick={() => pick(day)} aria-pressed={isSel}
                            aria-label={`${format(day, "EEEE d MMMM")}${list.length ? `, ${list.length} event${list.length > 1 ? "s" : ""}` : ""}`}
                            className={`relative flex min-h-[56px] flex-col items-stretch rounded-xl p-1 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:min-h-[88px] sm:p-1.5
                              ${isSel ? "bg-blue-50 ring-2 ring-blue-500" : isToday ? "bg-amber-50/70 ring-1 ring-amber-200" : "hover:bg-gray-50"}
                              ${!inMonth ? "opacity-40" : ""}`}>
                            <span className={`mx-auto grid h-7 w-7 place-items-center rounded-full text-sm tabular-nums sm:mx-0
                              ${isToday ? "bg-blue-600 font-bold text-white" : day.getDay() === 6 ? "text-red-600" : "text-gray-800"} ${list.length ? "font-semibold" : ""}`}>
                              {format(day, "d")}
                            </span>

                            {/* names on larger screens */}
                            <span className="mt-1 hidden flex-col gap-0.5 sm:flex">
                              {list.slice(0, 2).map((e) => {
                                const c = eventColor(e);
                                return (
                                  <span key={eventKey(e)} title={e.eventName}
                                    className="truncate rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight"
                                    style={{ color: c, backgroundColor: `color-mix(in srgb, ${c} 13%, transparent)` }}>
                                    {e.source === "evolve" && <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ backgroundColor: SOURCE_STYLE.evolve.color }} />}
                                    {e.eventName}
                                  </span>
                                );
                              })}
                              {list.length > 2 && <span className="px-1.5 text-[11px] font-medium text-gray-500">+{list.length - 2} more</span>}
                            </span>

                            {/* dots on phones */}
                            {list.length > 0 && (
                              <span className="mx-auto mt-1 flex gap-0.5 sm:hidden">
                                {list.slice(0, 3).map((e) => <span key={eventKey(e)} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: eventColor(e) }} />)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* ── the selected day, then what is coming up ── */}
            <div className="space-y-6 lg:col-span-1">
              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg" aria-label="Selected day">
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-lg font-bold text-gray-900">{isSameDay(selected, today) ? "Today" : format(selected, "EEEE")}</h3>
                  <span className="text-sm font-medium text-gray-500">{format(selected, "MMM d, yyyy")}</span>
                </div>
                <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
                  {isLoading ? (
                    [0, 1].map((i) => <div key={i} className="h-20 animate-pulse rounded-xl bg-gray-100" />)
                  ) : dayList.length === 0 ? (
                    <div className="py-10 text-center">
                      <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-gray-100">
                        <CalendarDays className="h-6 w-6 text-gray-400" />
                      </div>
                      <p className="font-medium text-gray-500">No events on this day</p>
                      <p className="mt-1 text-sm text-gray-400">Pick another date to see its events</p>
                    </div>
                  ) : (
                    dayList.map((e) => <EventRow key={eventKey(e)} event={e} onOpen={setOpen} />)
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg" aria-label="Coming up">
                <h3 className="mb-3 text-lg font-bold text-gray-900">Coming up</h3>
                {isLoading ? (
                  <div className="space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-14 animate-pulse rounded-xl bg-gray-100" />)}</div>
                ) : !coming.length ? (
                  <p className="text-sm text-gray-500">No events in the next three months.</p>
                ) : (
                  <ol className="space-y-1.5">
                    {coming.map(({ event, start, days: n }, i) => {
                      const color = eventColor(event);
                      const first = i === 0;
                      const time = timeRange(event);
                      return (
                        <li key={eventKey(event)}>
                          <button type="button" onClick={() => { pick(start < today ? today : start); setOpen(event); }}
                            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            style={first ? { backgroundColor: `color-mix(in srgb, ${color} 9%, transparent)` } : undefined}>
                            <div className={`grid shrink-0 place-items-center rounded-xl text-center leading-none ${first ? "h-14 w-14 text-white" : "h-12 w-12"}`}
                              style={first ? { backgroundColor: color } : { backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`, color }}>
                              {n === 0 ? <span className="text-[11px] font-bold">{start < today ? "On now" : "Today"}</span>
                                : n === 1 ? <span className="text-[10px] font-bold">Tomorrow</span>
                                : <span><span className={`block font-bold tabular-nums ${first ? "text-2xl" : "text-lg"}`}>{n}</span><span className="text-[10px] font-medium">days</span></span>}
                            </div>
                            <div className="min-w-0">
                              <p className={`truncate font-semibold text-gray-900 ${first ? "text-[15px]" : "text-sm"}`}>{event.eventName ?? "College event"}</p>
                              <p className="truncate text-xs text-gray-500">{format(start, "EEE, d MMM")}{time && `, ${time}`} · {SOURCE_STYLE[event.source ?? "edusys"].label}</p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </section>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>{open && <EventDetails event={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
};

export default HolidayWebPlanner;
