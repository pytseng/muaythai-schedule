import { NextResponse } from "next/server";
import { buildLiveEvents } from "@/lib/events-data";

export const dynamic = "force-dynamic";

/** Simulated daily scrape of live Muay Thai event schedules (as of July 15, 2026). */
export async function GET() {
  const scrapedAt = new Date().toISOString();
  // Simulate network scrape latency
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 400));

  const events = buildLiveEvents(scrapedAt).map((e) => ({
    ...e,
    lastScrapedAt: scrapedAt,
  }));

  return NextResponse.json({
    events,
    scrapedAt,
    source:
      "verified-only://onefc+rws+lumpinee (fabricated Max/Fairtex/CH7 stripped)",
  });
}
