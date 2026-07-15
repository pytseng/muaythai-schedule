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
  weightClass: string;
  discipline: "Muay Thai" | "Kickboxing" | "MMA";
  rounds: number;
  red: Fighter;
  blue: Fighter;
  result: BoutResult;
  method: BoutMethod;
  resultDetail?: string;
}

export type OrganizationId =
  | "rws"
  | "onefc"
  | "lumpinee"
  | "max"
  | "fairtex"
  | "channel7";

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
  /** ISO datetime in Asia/Bangkok */
  startTime: string;
  venue: string;
  city: string;
  country: string;
  status: "upcoming" | "live" | "completed";
  mainCardSummary: string;
  bouts: Bout[];
  lastScrapedAt: string;
}

export interface EventsPayload {
  events: Event[];
  scrapedAt: string;
  source: string;
}

export type TimeframeFilter =
  | "all"
  | "today"
  | "week"
  | "month"
  | "past";
