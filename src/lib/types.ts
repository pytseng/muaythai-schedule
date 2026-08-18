export type BoutResult =
  | "pending"
  | "red_win"
  | "blue_win"
  | "draw"
  | "nc";

export type BoutMethod =
  | "decision"
  | "ko"
  | "tko"
  | "submission"
  | "dq"
  | null;

export type Discipline =
  | "Muay Thai"
  | "Kickboxing"
  | "MMA"
  | "Submission Grappling"
  | "BJJ"
  | "Boxing";

/** Event-level sport category, used for the "martial art type" filter. */
export type Sport = "Muay Thai" | "BJJ" | "MMA" | "Boxing";

export interface Fighter {
  name: string;
  country: string;
  record?: string;
  gym?: string;
  imageUrl?: string;
}

export interface Bout {
  id: string;
  order: number;
  isMainEvent: boolean;
  isCoMain?: boolean;
  /** Card subsection when one night has multiple billed shows */
  cardSection?: string;
  weightClass: string;
  discipline: Discipline;
  rounds: number;
  red: Fighter;
  blue: Fighter;
  result: BoutResult;
  method: BoutMethod;
  resultDetail?: string;
  /** Provenance URLs for this bout */
  sourceUrls: string[];
}

export type OrganizationId =
  | "rws"
  | "onefc"
  | "lumpinee"
  | "bangla"
  | "patong"
  | "chiangmai"
  | "iris"
  | "afg"
  | "adcc"
  | "ufc"
  | "zuffaboxing";

export interface Organization {
  id: OrganizationId;
  name: string;
  shortName: string;
  accent: string;
  logoInitials: string;
}

export interface Event {
  id: string;
  name: string;
  organizationId: OrganizationId;
  sport: Sport;
  /** ISO datetime in Asia/Bangkok */
  startTime: string;
  venue: string;
  city: string;
  country: string;
  status: "upcoming" | "live" | "completed";
  mainCardSummary: string;
  bouts: Bout[];
  lastScrapedAt: string;
  /** Event-level source URLs */
  sourceUrls: string[];
  /** True when event date is confirmed but official bout list not published yet */
  cardPending?: boolean;
}

export interface EventsPayload {
  events: Event[];
  scrapedAt: string;
  source: string;
  scrapes?: {
    sourceId: string;
    ok: boolean;
    count: number;
    error: string | null;
    fetchedAt: string;
  }[];
}

export type TimeframeFilter =
  | "all"
  | "today"
  | "week"
  | "month"
  | "past";
