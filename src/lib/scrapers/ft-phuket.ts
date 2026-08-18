import type { Event, OrganizationId } from "../types";
import type { ScrapeResult } from "./types";

const STORE_BASE = "https://ftmuaythaitickets.com/wp-json/wc/store/v1";
const UA = "RingCardBot/1.0 (+https://muaythai-schedule.vercel.app)";

/** WooCommerce category IDs on ftmuaythaitickets.com */
const CATEGORIES = {
  bangla: 58,
  patong: 59,
} as const;

type StoreProduct = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  short_description?: string;
  categories?: { id: number; name: string; slug: string }[];
};

const MONTHS: Record<string, number> = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
};

function decodeEntities(text: string): string {
  return text
    .replace(/&#8211;/g, "-")
    .replace(/&ndash;/g, "-")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseEventDate(name: string): { y: number; m: number; d: number } | null {
  const m = name.match(
    /^(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i
  );
  if (!m) return null;
  const month = MONTHS[m[2].toLowerCase()];
  if (!month) return null;
  return { y: Number(m[3]), m: month, d: Number(m[1]) };
}

/** Default 21:00 ICT; override from short description when present. */
function parseStartHour(shortHtml: string | undefined): number {
  if (!shortHtml) return 21;
  const text = decodeEntities(shortHtml);
  const m = text.match(/EVENTS?\s+START(?:S)?\s+AT\s+(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!m) return 21;
  let hour = Number(m[1]);
  const ampm = m[3].toUpperCase();
  if (ampm === "PM" && hour < 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  return hour;
}

function orgFromProduct(p: StoreProduct): {
  organizationId: OrganizationId;
  venue: string;
} | null {
  const blob = `${p.name} ${p.slug} ${(p.categories ?? [])
    .map((c) => c.slug)
    .join(" ")}`.toLowerCase();
  if (blob.includes("bangla")) {
    return { organizationId: "bangla", venue: "Bangla Boxing Stadium" };
  }
  if (blob.includes("patong") || blob.includes("sai-nam-yen") || blob.includes("sai nam yen")) {
    return { organizationId: "patong", venue: "Patong Boxing Stadium (Sai Nam Yen)" };
  }
  return null;
}

function productToEvent(p: StoreProduct, scrapedAt: string): Event | null {
  const name = decodeEntities(p.name);
  const date = parseEventDate(name);
  const org = orgFromProduct(p);
  if (!date || !org) return null;

  const hour = parseStartHour(p.short_description);
  const mm = String(date.m).padStart(2, "0");
  const dd = String(date.d).padStart(2, "0");
  const hh = String(hour).padStart(2, "0");
  const startTime = `${date.y}-${mm}-${dd}T${hh}:00:00+07:00`;
  const id = `${org.organizationId}-${date.y}-${mm}-${dd}`;

  return {
    id,
    name:
      org.organizationId === "bangla"
        ? `Bangla Stadium - ${mm}/${dd}`
        : `Patong Stadium - ${mm}/${dd}`,
    organizationId: org.organizationId,
    sport: "Muay Thai",
    startTime,
    venue: org.venue,
    city: "Phuket",
    country: "Thailand",
    status: "upcoming",
    mainCardSummary: "Fight card TBA",
    lastScrapedAt: scrapedAt,
    cardPending: true,
    sourceUrls: [p.permalink, "https://ftmuaythaitickets.com/product-category/phuket/"],
    bouts: [],
  };
}

async function fetchCategory(categoryId: number): Promise<StoreProduct[]> {
  const url = `${STORE_BASE}/products?category=${categoryId}&per_page=100`;
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`FT store API ${res.status} for category ${categoryId}`);
  }
  return (await res.json()) as StoreProduct[];
}

/** Scrape Bangla + Patong listings via FT Muay Thai Tickets WooCommerce Store API. */
export async function scrapeFtPhuket(
  scrapedAt = new Date().toISOString()
): Promise<ScrapeResult> {
  const fetchedAt = new Date().toISOString();
  try {
    const [bangla, patong] = await Promise.all([
      fetchCategory(CATEGORIES.bangla),
      fetchCategory(CATEGORIES.patong),
    ]);
    const byId = new Map<string, Event>();
    for (const p of [...bangla, ...patong]) {
      const event = productToEvent(p, scrapedAt);
      if (!event) continue;
      byId.set(event.id, event);
    }
    return {
      sourceId: "ft-phuket",
      ok: true,
      events: [...byId.values()],
      fetchedAt,
    };
  } catch (e) {
    return {
      sourceId: "ft-phuket",
      ok: false,
      events: [],
      error: e instanceof Error ? e.message : "FT Phuket scrape failed",
      fetchedAt,
    };
  }
}
