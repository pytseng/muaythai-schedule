import type { Event } from "../types";

export type ScrapeSourceId = "ft-phuket" | "sorying-chiangmai";

export interface ScrapeResult {
  sourceId: ScrapeSourceId;
  ok: boolean;
  events: Event[];
  error?: string;
  fetchedAt: string;
}
