import { parseISO } from "date-fns";
import { buildLiveEvents, withResolvedStatuses } from "../events-data";
import { getVisibleWindow } from "../filters";
import type { Event } from "../types";
import { scrapeChiangMai } from "./chiangmai";
import { scrapeFtPhuket } from "./ft-phuket";
import type { ScrapeResult } from "./types";

export type { ScrapeResult } from "./types";
export { scrapeFtPhuket } from "./ft-phuket";
export { scrapeChiangMai } from "./chiangmai";

export interface AggregatedEvents {
  events: Event[];
  scrapedAt: string;
  sources: ScrapeResult[];
  source: string;
}

function withinWindow(event: Event, from: Date, to: Date): boolean {
  const t = parseISO(event.startTime).getTime();
  return t >= from.getTime() && t <= to.getTime();
}

/** Bangkok curated dataset + live Phuket / Chiang Mai scrapes. */
export async function loadAllEvents(
  scrapedAt = new Date().toISOString()
): Promise<AggregatedEvents> {
  const [phuket, chiangmai] = await Promise.all([
    scrapeFtPhuket(scrapedAt),
    scrapeChiangMai(scrapedAt),
  ]);

  const bangkok = buildLiveEvents(scrapedAt).map((e) => ({
    ...e,
    lastScrapedAt: scrapedAt,
  }));

  const byId = new Map<string, Event>();
  for (const e of [...bangkok, ...phuket.events, ...chiangmai.events]) {
    byId.set(e.id, e);
  }

  const { from, to } = getVisibleWindow();
  const events = withResolvedStatuses(
    [...byId.values()].filter((e) => withinWindow(e, from, to))
  ).sort(
    (a, b) => parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime()
  );

  const sourceParts = [
    "curated://onefc+rws+lumpinee",
    phuket.ok ? "scrape://ft-phuket" : "scrape://ft-phuket(failed)",
    chiangmai.ok
      ? "scrape://sorying-chiangmai"
      : "scrape://sorying-chiangmai(fallback-cadence)",
  ];

  return {
    events,
    scrapedAt,
    sources: [phuket, chiangmai],
    source: sourceParts.join(" | "),
  };
}
