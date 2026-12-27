import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { addMonths, endOfDay, endOfMonth, format, startOfDay, startOfMonth } from "date-fns";
import { EVOLVE_API_URL, EVOLVE_CALENDAR_CACHE_KEY, HOLIDAY_CACHE_KEY } from "../../../../constants";
import { EventCalenderEndpoint } from "../services/CalenderService";
import type { EventModel } from "../model/CalenderModel";
import { uniqueEvents } from "../utils/calendarUtils";

/* ── Edusys (the college calendar): asked for one month at a time ── */
const encode = (payload: Record<string, string>) => btoa(unescape(encodeURIComponent(JSON.stringify(payload))));

const fetchEdusysMonth = async (ym: string): Promise<EventModel[]> => {
  try {
    const raw = await EventCalenderEndpoint.getAll(encode({ p1: "monthly", p2: ym }));
    return (raw as unknown as Record<string, string>[]).map((e) => ({
      source: "edusys" as const,
      eventId: Number(e.event_id),
      eventName: e.event_name,
      summary: e.summary,
      description: e.description,
      location: e.location,
      organizerName: e.organizer_name,
      organizedBy: e.organized_by,
      eventType: e.event_type,
      status: e.status,
      colorCode: e.color_code,
      startDate: e.start_date,
      endDate: e.end_date,
      startTime: e.start_time,
      endTime: e.end_time,
    }));
  } catch (err) {
    if ((err as { response?: { status?: number } }).response?.status === 404) return []; // Edusys answers 404 for a month with no events
    throw err;
  }
};

/* ── Evolve: published events, from the public GET /public/events/calendar (no sign-in) ── */
interface EvolveEventRow {
  id: number; eventCode?: string; title: string; description?: string | null; startAt: string; endAt: string; status: string;
  category?: { name: string; colourHex?: string; icon?: string | null } | null;
  rooms?: { room?: { name?: string; building?: { name?: string } | null } | null }[];
}

const where = (r: EvolveEventRow) =>
  (r.rooms ?? []).map((x) => [x.room?.name, x.room?.building?.name].filter(Boolean).join(", ")).filter(Boolean).join(" · ") || undefined;

const fromEvolve = (r: EvolveEventRow): EventModel => {
  const s = new Date(r.startAt);
  const e = new Date(r.endAt);
  return {
    source: "evolve",
    eventId: r.id,
    eventCode: r.eventCode,
    eventName: r.title,
    description: r.description ?? undefined,
    location: where(r),
    category: r.category?.name,
    categoryIcon: r.category?.icon ?? undefined,
    colorCode: r.category?.colourHex,
    status: r.status,
    // shown in local time, in the same shape Edusys sends
    startDate: format(s, "yyyy-MM-dd"),
    endDate: format(e, "yyyy-MM-dd"),
    startTime: format(s, "HH:mm:ss"),
    endTime: format(e, "HH:mm:ss"),
  };
};

/** plain fetch, no custom headers: a "simple" cross-origin GET, so the browser sends no preflight */
const fetchEvolveMonth = async (ym: string): Promise<EventModel[]> => {
  const [y, m] = ym.split("-").map(Number);
  const from = new Date(y, m - 1, 1);
  const qs = new URLSearchParams({ from: from.toISOString(), to: endOfMonth(from).toISOString() });
  const res = await fetch(`${EVOLVE_API_URL}/public/events/calendar?${qs}`);
  if (!res.ok) throw Object.assign(new Error(`Evolve calendar: ${res.status}`), { response: { status: res.status } });
  const body = (await res.json()) as { data?: EvolveEventRow[] };
  return (body.data ?? []).map(fromEvolve);
};

/** the months ("yyyy-MM") a window touches */
const monthsBetween = (from: Date, to: Date) => {
  const out: string[] = [];
  for (let m = startOfMonth(from); m <= to; m = addMonths(m, 1)) out.push(format(m, "yyyy-MM"));
  return out;
};

/** retry once on a network or server error; never on 4xx */
const retryOnce = (n: number, err: unknown) => n < 1 && !((err as { response?: { status?: number } }).response?.status ?? 500).toString().startsWith("4");

/**
 * College (Edusys) and Evolve events between two days, as one list.
 * Both are loaded a month at a time and cached per month, so the grid, "Coming up" and the
 * selected day share the same requests. One source failing does not hide the other.
 */
export const useCalendarEvents = (fromDay: Date, toDay: Date) => {
  const months = monthsBetween(startOfDay(fromDay), endOfDay(toDay));

  const edusys = useQueries({
    queries: months.map((ym) => ({
      queryKey: [HOLIDAY_CACHE_KEY, "month", ym],
      queryFn: () => fetchEdusysMonth(ym),
      staleTime: 10 * 60_000,
      refetchInterval: false as const,
      retry: retryOnce,
    })),
  });

  const evolve = useQueries({
    queries: months.map((ym) => ({
      queryKey: [EVOLVE_CALENDAR_CACHE_KEY, "month", ym],
      queryFn: () => fetchEvolveMonth(ym),
      staleTime: 2 * 60_000,
      refetchInterval: false as const,
      retry: retryOnce,
    })),
  });

  const stamp = [...edusys, ...evolve].map((q) => q.dataUpdatedAt).join();
  const events = useMemo(
    () => uniqueEvents([...edusys, ...evolve].map((q) => q.data ?? [])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stamp],
  );

  return {
    events,
    isLoading: edusys.some((q) => q.isLoading) || evolve.some((q) => q.isLoading),
    edusysError: edusys.some((q) => q.isError),
    evolveError: evolve.some((q) => q.isError),
    isFetching: edusys.some((q) => q.isFetching) || evolve.some((q) => q.isFetching),
    refetch: () => { edusys.forEach((q) => q.refetch()); evolve.forEach((q) => q.refetch()); },
  };
};
