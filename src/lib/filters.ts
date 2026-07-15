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
import type { Event, TimeframeFilter } from "./types";

/** App "today" anchor for the lab dataset (live as of July 15, 2026). */
export const APP_TODAY = new Date("2026-07-15T12:00:00+07:00");

export function getVisibleWindow(now = APP_TODAY) {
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
    now?: Date;
  }
): Event[] {
  const now = opts.now ?? APP_TODAY;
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
