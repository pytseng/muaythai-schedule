export const IOS_ASSETS = {
  eventCardBg: "/assets/ios/event-card-bg.jpg",
  logoOneFc: "/assets/ios/logo-onefc.png",
  logoRws: "/assets/ios/logo-rws.png",
  logoMax: "/assets/ios/logo-max.png",
  logoOther: "/assets/ios/logo-other.png",
} as const;

export const ORG_LOGOS: Record<string, string | undefined> = {
  onefc: IOS_ASSETS.logoOneFc,
  rws: IOS_ASSETS.logoRws,
  max: IOS_ASSETS.logoMax,
  lumpinee: IOS_ASSETS.logoOther,
};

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
