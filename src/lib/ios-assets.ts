export const IOS_ASSETS = {
  eventCardBg: "/assets/ios/event-card-bg.jpg",
  logoOneFc: "/assets/ios/logo-onefc.png",
  iconCalendar: "/assets/ios/icon-calendar.png",
  iconMapPin: "/assets/ios/icon-map-pin.png",
  iconMegaphone: "/assets/ios/icon-megaphone.png",
} as const;

export const ORG_LOGOS: Record<string, string | undefined> = {
  onefc: IOS_ASSETS.logoOneFc,
};
