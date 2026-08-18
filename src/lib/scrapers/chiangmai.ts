import { addDays, format, getDay, parseISO, startOfDay } from "date-fns";
import type { Event } from "../types";
import { getAppToday } from "../filters";
import type { ScrapeResult } from "./types";

const SORYING_URL = "https://www.soryingarena.com/";
const SCHEDULE_REF =
  "https://muaythaichiangmai.com/chiangmai-boxing-stadium";
const UA = "RingCardBot/1.0 (+https://muaythai-schedule.vercel.app)";

const MONTHS: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

function makeEvent(
  y: number,
  m: number,
  d: number,
  scrapedAt: string,
  sourceUrls: string[]
): Event {
  const mm = String(m).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return {
    id: `chiangmai-${y}-${mm}-${dd}`,
    name: `Chiangmai Boxing Stadium - ${mm}/${dd}`,
    organizationId: "chiangmai",
    sport: "Muay Thai",
    startTime: `${y}-${mm}-${dd}T21:00:00+07:00`,
    venue: "Chiangmai Boxing Stadium",
    city: "Chiang Mai",
    country: "Thailand",
    status: "upcoming",
    mainCardSummary: "Fight card TBA",
    lastScrapedAt: scrapedAt,
    cardPending: true,
    sourceUrls,
    bouts: [],
  };
}

/** Parse listed fight nights from the Sorying Arena homepage HTML. */
export function parseSoryingFightDates(html: string): { y: number; m: number; d: number }[] {
  const found = new Map<string, { y: number; m: number; d: number }>();
  const re =
    /(\d{1,2})\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(202\d)/gi;
  for (const match of html.matchAll(re)) {
    const d = Number(match[1]);
    const m = MONTHS[match[2].toLowerCase()];
    const y = Number(match[3]);
    if (!m) continue;
    const key = `${y}-${m}-${d}`;
    found.set(key, { y, m, d });
  }
  return [...found.values()];
}

/**
 * Stadium publishes Mon-Sat 21:00 ICT. Fill the next `daysAhead` nights
 * so the app stays useful when the Wix page only lists a few dates.
 */
export function expandChiangMaiCadence(
  scrapedAt: string,
  daysAhead = 21,
  now = getAppToday()
): Event[] {
  const events: Event[] = [];
  const start = startOfDay(now);
  for (let i = 0; i < daysAhead; i++) {
    const day = addDays(start, i);
    const weekday = getDay(day); // 0 Sun … 6 Sat
    if (weekday === 0) continue;
    const y = Number(format(day, "yyyy"));
    const m = Number(format(day, "M"));
    const d = Number(format(day, "d"));
    events.push(
      makeEvent(y, m, d, scrapedAt, [SORYING_URL, SCHEDULE_REF])
    );
  }
  return events;
}

/** Scrape Sorying Arena fight list, then merge with published Mon-Sat cadence. */
export async function scrapeChiangMai(
  scrapedAt = new Date().toISOString()
): Promise<ScrapeResult> {
  const fetchedAt = new Date().toISOString();
  const byId = new Map<string, Event>();

  for (const e of expandChiangMaiCadence(scrapedAt)) {
    byId.set(e.id, e);
  }

  try {
    const res = await fetch(SORYING_URL, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Sorying Arena HTTP ${res.status}`);
    }
    const html = await res.text();
    const dates = parseSoryingFightDates(html);
    for (const { y, m, d } of dates) {
      const event = makeEvent(y, m, d, scrapedAt, [SORYING_URL, SCHEDULE_REF]);
      byId.set(event.id, event);
    }

    // Drop cadence nights more than a day before today (keep scrape + upcoming).
    const cutoff = startOfDay(addDays(getAppToday(), -1)).getTime();
    const events = [...byId.values()].filter(
      (e) => parseISO(e.startTime).getTime() >= cutoff
    );

    return {
      sourceId: "sorying-chiangmai",
      ok: true,
      events,
      fetchedAt,
    };
  } catch (e) {
    const cutoff = startOfDay(addDays(getAppToday(), -1)).getTime();
    const events = [...byId.values()].filter(
      (e) => parseISO(e.startTime).getTime() >= cutoff
    );
    return {
      sourceId: "sorying-chiangmai",
      ok: false,
      events,
      error: e instanceof Error ? e.message : "Chiang Mai scrape failed",
      fetchedAt,
    };
  }
}
