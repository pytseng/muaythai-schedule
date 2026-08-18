import {
  addMonths,
  endOfDay,
  endOfMonth,
  endOfWeek,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import type { Event, Sport, TimeframeFilter } from "./types";

/** Calendar "today" in Asia/Bangkok (noon ICT), recomputed each call. */
export function getAppToday(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return new Date(`${y}-${m}-${d}T12:00:00+07:00`);
}

/** @deprecated Use getAppToday() so filters stay current across days. */
export const APP_TODAY = getAppToday();

export function getVisibleWindow(now = getAppToday()) {
  return {
    from: startOfDay(subMonths(now, 3)),
    to: endOfDay(addMonths(now, 3)),
  };
}

export function filterEvents(
  events: Event[],
  opts: {
    timeframe: TimeframeFilter;
    city: string;
    date: string | null;
    /** Empty or omitted = all sports. */
    sports?: Sport[];
    now?: Date;
  }
): Event[] {
  const now = opts.now ?? getAppToday();
  const { from, to } = getVisibleWindow(now);

  let filtered = events.filter((e) => {
    const t = parseISO(e.startTime);
    return isWithinInterval(t, { start: from, end: to });
  });

  if (opts.city && opts.city !== "all") {
    filtered = filtered.filter(
      (e) => e.city.toLowerCase() === opts.city.toLowerCase()
    );
  }

  if (opts.sports && opts.sports.length > 0) {
    const sports = opts.sports;
    filtered = filtered.filter((e) => sports.includes(e.sport));
  }

  if (opts.date) {
    const day = parseISO(opts.date);
    filtered = filtered.filter((e) => {
      const t = parseISO(e.startTime);
      return (
        t >= startOfDay(day) && t <= endOfDay(day)
      );
    });
  }

  switch (opts.timeframe) {
    case "today": {
      filtered = filtered.filter((e) => {
        const t = parseISO(e.startTime);
        return t >= startOfDay(now) && t <= endOfDay(now);
      });
      break;
    }
    case "week": {
      const start = startOfWeek(now, { weekStartsOn: 1 });
      const end = endOfWeek(now, { weekStartsOn: 1 });
      filtered = filtered.filter((e) => {
        const t = parseISO(e.startTime);
        return isWithinInterval(t, { start, end }) && t >= startOfDay(now);
      });
      break;
    }
    case "month": {
      const start = startOfMonth(now);
      const end = endOfMonth(now);
      filtered = filtered.filter((e) => {
        const t = parseISO(e.startTime);
        return isWithinInterval(t, { start, end }) && t >= startOfDay(now);
      });
      break;
    }
    case "past": {
      filtered = filtered.filter((e) => parseISO(e.startTime) < startOfDay(now));
      break;
    }
    case "all":
    default: {
      // Prefer upcoming first when showing all; past still included
      break;
    }
  }

  return filtered.sort((a, b) => {
    const ta = parseISO(a.startTime).getTime();
    const tb = parseISO(b.startTime).getTime();
    if (opts.timeframe === "past") return tb - ta;
    return ta - tb;
  });
}

export function uniqueCities(events: Event[]): string[] {
  return [...new Set(events.map((e) => e.city))].sort();
}

export const SPORTS: Sport[] = ["Muay Thai", "BJJ", "MMA", "Boxing"];
