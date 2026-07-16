import type { Event, OrganizationId } from "./types";

export const IOS_ASSETS = {
  eventCardBg: "/assets/ios/event-card-bg.jpg",
  /** Design assets from /Assets (Property 1=*.png) */
  logoOneFc: "/assets/logos/onefc.png",
  logoRws: "/assets/logos/rws.png",
  logoMax: "/assets/logos/max.png",
  logoOther: "/assets/logos/other.png",
} as const;

export const ORG_LOGOS: Record<OrganizationId | "max", string> = {
  onefc: IOS_ASSETS.logoOneFc,
  rws: IOS_ASSETS.logoRws,
  lumpinee: IOS_ASSETS.logoOther,
  max: IOS_ASSETS.logoMax,
};

/** Resolve card logo — ONE / One FC events always use the OneFC asset. */
export function getEventLogoSrc(event: Pick<Event, "id" | "name" | "organizationId">): string {
  const name = event.name.toLowerCase();
  const id = event.id.toLowerCase();
  const isOneFc =
    event.organizationId === "onefc" ||
    id.startsWith("one-") ||
    /\bone\b/.test(name) ||
    name.includes("one championship") ||
    name.includes("one friday") ||
    name.includes("one fight");

  if (isOneFc) return ORG_LOGOS.onefc;
  return ORG_LOGOS[event.organizationId] ?? IOS_ASSETS.logoOther;
}

export const EVENT_THUMBNAILS: Record<string, string> = {
  "one-ff-161": "/assets/events/one-ff-161.jpg",
  "rws-2026-07-11": "/assets/events/rws-2026-07-11.jpg",
  "lsc-2026-07-11": "/assets/events/lsc-2026-07-11.jpg",
  "one-ff-162": "/assets/events/one-ff-162.jpg",
  "one-fn-45": "/assets/events/one-fn-45.jpg",
  "rws-2026-07-18": "/assets/events/rws-2026-07-18.jpg",
  "lsc-2026-07-18": "/assets/events/lsc-2026-07-18.jpg",
  "rws-2026-07-25": "/assets/events/rws-2026-07-25.jpg",
  "lsc-2026-07-25": "/assets/events/lsc-2026-07-25.jpg",
  fallback: IOS_ASSETS.eventCardBg,
};
