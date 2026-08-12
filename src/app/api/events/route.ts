import { NextResponse } from "next/server";
import { loadAllEvents } from "@/lib/scrapers";

export const dynamic = "force-dynamic";

/** Bangkok curated cards + live Phuket / Chiang Mai scrapes. */
export async function GET() {
  const scrapedAt = new Date().toISOString();
  const { events, sources, source } = await loadAllEvents(scrapedAt);

  return NextResponse.json({
    events,
    scrapedAt,
    source,
    scrapes: sources.map((s) => ({
      sourceId: s.sourceId,
      ok: s.ok,
      count: s.events.length,
      error: s.error ?? null,
      fetchedAt: s.fetchedAt,
    })),
  });
}
