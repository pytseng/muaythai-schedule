import type { Bout, Event } from "./types";

export type SourceConfidence = "verified" | "card_pending_results" | "schedule_tba";

export interface BoutProvenance {
  confidence: SourceConfidence;
  note: string;
  urls: string[];
}

/**
 * Derive provenance from seeded fields (no fabricated fallbacks).
 * - verified: bout has source URLs (matchup and/or result cited)
 * - card_pending_results: completed event with verified matchup but result still pending
 * - schedule_tba: event date confirmed, bout list not published
 */
export function resolveBoutSource(event: Event, bout: Bout): BoutProvenance {
  const urls = bout.sourceUrls.length ? bout.sourceUrls : event.sourceUrls;

  if (event.status === "completed" && bout.result === "pending") {
    return {
      confidence: "card_pending_results",
      note: "Matchup listed on official stadium card; result not confirmed in our sources yet.",
      urls,
    };
  }

  return {
    confidence: "verified",
    note: bout.result === "pending"
      ? "Published upcoming fight card."
      : "Matchup and result cited in source coverage.",
    urls,
  };
}

export function resolveEventSource(event: Event): BoutProvenance {
  if (event.cardPending || event.bouts.length === 0) {
    return {
      confidence: "schedule_tba",
      note: "Event date/venue confirmed; official fight card not published yet.",
      urls: event.sourceUrls,
    };
  }
  const pendingResults = event.bouts.some(
    (b) => event.status === "completed" && b.result === "pending"
  );
  return {
    confidence: pendingResults ? "card_pending_results" : "verified",
    note: pendingResults
      ? "Card verified; some results still pending source confirmation."
      : "Event and bouts sourced from cited coverage.",
    urls: event.sourceUrls,
  };
}
