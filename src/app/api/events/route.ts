import { NextResponse } from "next/server";
import { buildLiveEvents, withResolvedStatuses } from "@/lib/events-data";

export const dynamic = "force-dynamic";

/** Simulated scrape of live Muay Thai schedules; statuses resolve from wall clock. */
export async function GET() {
  const scrapedAt = new Date().toISOString();
  // Simulate network scrape latency
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 400));

  const events = withResolvedStatuses(
    buildLiveEvents(scrapedAt).map((e) => ({
      ...e,
      lastScrapedAt: scrapedAt,
    }))
  );

  return NextResponse.json({
    events,
    scrapedAt,
    source: "verified-only://onefc+rws+lumpinee",
  });
}
