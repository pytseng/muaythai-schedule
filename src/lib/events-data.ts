import { addHours, isBefore, parseISO } from "date-fns";
import type { Bout, Discipline, Event, Organization } from "./types";

export const ORGANIZATIONS: Record<string, Organization> = {
  rws: {
    id: "rws",
    name: "Rajadamnern World Series",
    shortName: "RWS",
    accent: "#FF6A00",
    logoInitials: "RWS",
  },
  onefc: {
    id: "onefc",
    name: "ONE Championship",
    shortName: "ONE",
    accent: "#00E676",
    logoInitials: "ONE",
  },
  lumpinee: {
    id: "lumpinee",
    name: "Lumpinee Super Champ",
    shortName: "LSC",
    accent: "#FFD600",
    logoInitials: "LSC",
  },
  bangla: {
    id: "bangla",
    name: "Bangla Boxing Stadium",
    shortName: "Bangla",
    accent: "#00BCD4",
    logoInitials: "BGL",
  },
  patong: {
    id: "patong",
    name: "Patong Boxing Stadium",
    shortName: "Patong",
    accent: "#FF7043",
    logoInitials: "PTG",
  },
  chiangmai: {
    id: "chiangmai",
    name: "Chiangmai Boxing Stadium",
    shortName: "CMBS",
    accent: "#AB47BC",
    logoInitials: "CM",
  },
  iris: {
    id: "iris",
    name: "IRIS Jiu-Jitsu Championship",
    shortName: "IRIS",
    accent: "#7C4DFF",
    logoInitials: "IRIS",
  },
  afg: {
    id: "afg",
    name: "AFG Open",
    shortName: "AFG",
    accent: "#2979FF",
    logoInitials: "AFG",
  },
  adcc: {
    id: "adcc",
    name: "ADCC Submission Fighting World Championship",
    shortName: "ADCC",
    accent: "#F50057",
    logoInitials: "ADCC",
  },
  ufc: {
    id: "ufc",
    name: "Ultimate Fighting Championship",
    shortName: "UFC",
    accent: "#D20A0A",
    logoInitials: "UFC",
  },
  zuffaboxing: {
    id: "zuffaboxing",
    name: "Zuffa Boxing",
    shortName: "Zuffa Boxing",
    accent: "#FFC400",
    logoInitials: "ZB",
  },
};

function fighter(
  name: string,
  country: string,
  extras?: { record?: string; gym?: string }
) {
  return {
    name,
    country,
    ...extras,
    imageUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1a1a1a&color=ffffff&size=128&bold=true`,
  };
}

function bout(
  id: string,
  order: number,
  opts: {
    weightClass: string;
    discipline?: Discipline;
    rounds?: number;
    red: ReturnType<typeof fighter>;
    blue: ReturnType<typeof fighter>;
    isMainEvent?: boolean;
    isCoMain?: boolean;
    cardSection?: string;
    result?: Bout["result"];
    method?: Bout["method"];
    resultDetail?: string;
    sourceUrls: string[];
  }
): Bout {
  return {
    id,
    order,
    isMainEvent: opts.isMainEvent ?? false,
    isCoMain: opts.isCoMain ?? false,
    cardSection: opts.cardSection,
    weightClass: opts.weightClass,
    discipline: opts.discipline ?? "Muay Thai",
    rounds: opts.rounds ?? 3,
    red: opts.red,
    blue: opts.blue,
    result: opts.result ?? "pending",
    method: opts.method ?? null,
    resultDetail: opts.resultDetail,
    sourceUrls: opts.sourceUrls,
  };
}

/** Derive upcoming / live / completed from start time vs wall clock. */
export function withResolvedStatuses(
  events: Event[],
  now = new Date()
): Event[] {
  return events.map((e) => {
    const start = parseISO(e.startTime);
    const endApprox = addHours(start, 4);
    let status: Event["status"];
    if (isBefore(now, start)) status = "upcoming";
    else if (isBefore(now, endApprox)) status = "live";
    else status = "completed";
    return { ...e, status };
  });
}

/**
 * Verified-only live dataset (ONE / RWS / Lumpinee Super Champ).
 * Upcoming RWS/LSC dates without a published card use `cardPending: true`.
 * Call `withResolvedStatuses` before serving so badges track the real date.
 */
export function buildLiveEvents(scrapedAt = new Date().toISOString()): Event[] {
  const withSport = (events: Omit<Event, "sport">[]): Event[] =>
    events.map((e) => ({ ...e, sport: "Muay Thai" }));
  return withSport(buildLiveEventsRaw(scrapedAt));
}

function buildLiveEventsRaw(scrapedAt: string): Omit<Event, "sport">[] {
  const ff161Sources = [
    "https://www.beinsports.com/en-us/mixed-martial-arts/one-championship/articles/one-friday-fights-161-results-18-year-old-star-jaradchai-overcomes-adversity-petsiam-demolishes-taghizade-2026-07-10",
    "https://cagesidepress.com/2026/07/10/one-friday-fights-161-the-inner-circle-21-live-stream-and-results/",
    "https://www.onefc.com/news/one-friday-fights-161-main-event-result-jaradchai-survives-knockdown-to-rally-past-othman-rhouni/",
  ];
  const ic21Sources = [
    "https://cagesidepress.com/2026/07/10/one-friday-fights-161-the-inner-circle-21-live-stream-and-results/",
    "https://www.onefc.com/news/the-inner-circle-21-co-main-event-result-shozo-isojima-stops-eduard-folayang-with-wild-first-round-finish/",
  ];
  const rws202Sources = [
    "https://muaythairecords.com/events/rajadamnern-world-series-202-th",
    "https://zianmuay.org/news_muay_detail-5244",
    "https://www.bbc.com/sport/articles/c5yz16r1ggeo",
  ];
  const lsc0711Sources = [
    "https://lumpineestadium.com/fights/lumpinee-super-champ-11-july-2026",
  ];

  return [
    // ——— PAST: ONE Friday Fights 161 & The Inner Circle 21 ———
    {
      id: "one-ff-161",
      name: "ONE Friday Fights 161 & The Inner Circle 21",
      organizationId: "onefc",
      startTime: "2026-07-10T19:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Jaradchai Maxjandee vs. Othman Rhouni",
      lastScrapedAt: scrapedAt,
      sourceUrls: [...ff161Sources, ...ic21Sources],
      bouts: [
        bout("one-ff-161-1", 1, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Flyweight",
          red: fighter("Jaradchai Maxjandee", "Thailand", {
            gym: "Maxjandee / PK Saenchai",
          }),
          blue: fighter("Othman Rhouni", "Morocco", { gym: "Team Mehdi Zatout" }),
          isMainEvent: true,
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-2", 2, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Strawweight",
          discipline: "Kickboxing",
          red: fighter("Petsiam T2A Waterubon", "Thailand"),
          blue: fighter("Nihad Taghizade", "Azerbaijan"),
          isCoMain: true,
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R1 1:53",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-3", 3, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Strawweight",
          red: fighter("Petsangwan Sor Samarngarment", "Thailand"),
          blue: fighter("Tonglampoon FA Group", "Thailand"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R1 2:57",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-4", 4, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Featherweight",
          red: fighter("Tom Keogh", "Ireland"),
          blue: fighter("Michael Baranov", "Russia"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R2 0:46",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-5", 5, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Flyweight",
          red: fighter("Klarob NuiCafeboran", "Thailand"),
          blue: fighter("Omar El Halabi", "Lebanon"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-6", 6, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Bantamweight",
          red: fighter("Kulabkaw Luksingnamchai", "Thailand"),
          blue: fighter("Meshal Alsaeed", "Saudi Arabia"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R2 1:15",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-7", 7, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Featherweight",
          discipline: "MMA",
          red: fighter("Go Todoroki", "Japan"),
          blue: fighter("Alexandre Khan", "France"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R1 3:21",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-8", 8, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Flyweight",
          red: fighter("Sunvo Torfunfarm", "Thailand"),
          blue: fighter("Khundet PK Saenchai", "Thailand"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R3 2:28",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-9", 9, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Featherweight",
          discipline: "Submission Grappling",
          red: fighter("Phatiphan Arthinkong", "Thailand"),
          blue: fighter("J Han", "South Korea"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: ff161Sources,
        }),
        bout("one-ff-161-10", 10, {
          cardSection: "ONE Friday Fights 161",
          weightClass: "Lightweight",
          discipline: "MMA",
          red: fighter("Min Sung Kang", "South Korea"),
          blue: fighter("Yusei Iwakura", "Japan"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R2 2:07",
          sourceUrls: ff161Sources,
        }),
        bout("one-ic-21-1", 11, {
          cardSection: "The Inner Circle 21",
          weightClass: "Strawweight",
          discipline: "MMA",
          red: fighter("Joshua Pacio", "Philippines"),
          blue: fighter("Mansur Malachiev", "Russia"),
          isMainEvent: true,
          result: "red_win",
          method: "submission",
          resultDetail: "RNC R1 4:23 (title defense)",
          sourceUrls: ic21Sources,
        }),
        bout("one-ic-21-2", 12, {
          cardSection: "The Inner Circle 21",
          weightClass: "Lightweight",
          discipline: "MMA",
          red: fighter("Shozo Isojima", "Japan"),
          blue: fighter("Eduard Folayang", "Philippines"),
          isCoMain: true,
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R1 4:29",
          sourceUrls: ic21Sources,
        }),
        bout("one-ic-21-3", 13, {
          cardSection: "The Inner Circle 21",
          weightClass: "Catchweight",
          red: fighter("Detchawalit Silkmuaythai", "Thailand"),
          blue: fighter("Tom Casse", "France"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: [
            "https://cagesidepress.com/2026/07/10/one-friday-fights-161-the-inner-circle-21-live-stream-and-results/",
          ],
        }),
        bout("one-ic-21-4", 14, {
          cardSection: "The Inner Circle 21",
          weightClass: "Catchweight",
          red: fighter("Ali Kelat", "Morocco"),
          blue: fighter("Elies Abdelali", "France"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R3 2:29",
          sourceUrls: [
            "https://cagesidepress.com/2026/07/10/one-friday-fights-161-the-inner-circle-21-live-stream-and-results/",
          ],
        }),
      ],
    },

    // ——— PAST: RWS 202 (Jul 11) ———
    {
      id: "rws-2026-07-11",
      name: "RWS Rajadamnern World Series 202",
      organizationId: "rws",
      startTime: "2026-07-11T19:00:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Niall McGreevy KO Tapaokaew (Welterweight Title)",
      lastScrapedAt: scrapedAt,
      sourceUrls: rws202Sources,
      bouts: [
        bout("rws-0711-1", 1, {
          weightClass: "Welterweight (147 lbs)",
          red: fighter("Nakrarin Thepracha", "Thailand"),
          blue: fighter("Zhao Zijian", "China"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R2",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-2", 2, {
          weightClass: "Super Lightweight (132 lbs)",
          red: fighter("Sinue Juarez Victorino", "Mexico"),
          blue: fighter("Hu Ye", "China"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-3", 3, {
          weightClass: "Super Welterweight (140 lbs)",
          red: fighter("Kimluay Wankhongohm", "Thailand", { gym: "WKO" }),
          blue: fighter("Tadhg Gannon", "Ireland"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-4", 4, {
          weightClass: "Lightweight (155 lbs)",
          red: fighter("PheuThai Por.Panomporn", "Thailand"),
          blue: fighter("Hamza Sabri", "Morocco"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R2",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-5", 5, {
          weightClass: "Welterweight (147 lbs)",
          red: fighter("Kirill Khomutov", "Russia"),
          blue: fighter("Erdem Dincer", "Turkey"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R2",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-6", 6, {
          weightClass: "Welterweight Title (147 lbs)",
          rounds: 5,
          red: fighter("Tapaokaew Singha Mawynn", "Thailand"),
          blue: fighter("Niall McGreevy", "Ireland"),
          isMainEvent: true,
          result: "blue_win",
          method: "ko",
          resultDetail: "KO R2 — Rajadamnern Welterweight Title",
          sourceUrls: rws202Sources,
        }),
        bout("rws-0711-7", 7, {
          weightClass: "Flyweight (112 lbs)",
          red: fighter("Rungratree RongrienRatchawinitBangKaew", "Thailand"),
          blue: fighter("Rhona Walker", "United Kingdom"),
          result: "red_win",
          method: "decision",
          resultDetail: "Split Decision",
          sourceUrls: rws202Sources,
        }),
      ],
    },

    // ——— PAST: LSC Jul 11 (card verified; results not published in sources we found) ———
    {
      id: "lsc-2026-07-11",
      name: "Lumpinee Super Champ — July 11",
      organizationId: "lumpinee",
      startTime: "2026-07-11T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Kittisak vs. Hasnain (123 lbs)",
      lastScrapedAt: scrapedAt,
      sourceUrls: lsc0711Sources,
      bouts: [
        bout("lsc-0711-1", 1, {
          weightClass: "104 lbs",
          rounds: 5,
          red: fighter("Fahpah Jimjam Boxing", "Thailand", {
            gym: "Jimjam Boxing",
          }),
          blue: fighter("Srithonchai Sor.Phetmongkolchai", "Thailand"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-2", 2, {
          weightClass: "121 lbs",
          rounds: 5,
          red: fighter("Revo Sor.Songtham", "Thailand"),
          blue: fighter("Alessandra Manenti", "Italy"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-3", 3, {
          weightClass: "114 lbs",
          rounds: 5,
          red: fighter("Saketdao Phetphrommakhun", "Thailand"),
          blue: fighter("Zakaria Aatar", "Morocco"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-4", 4, {
          weightClass: "138 lbs",
          rounds: 5,
          red: fighter("Dechuthai Sor.Songtham", "Thailand"),
          blue: fighter("Mohamed-Amine Tijani", "Algeria"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-5", 5, {
          weightClass: "129 lbs",
          rounds: 5,
          red: fighter("Kao Por.Homklin", "Australia", { gym: "Por.Homklin" }),
          blue: fighter("Alessandro Mele", "Italy"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-6", 6, {
          weightClass: "143 lbs",
          rounds: 5,
          red: fighter("Jafoong Phetphrommakhun", "Thailand"),
          blue: fighter("Khalid Sailane", "Morocco"),
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
        bout("lsc-0711-7", 7, {
          weightClass: "123 lbs",
          rounds: 5,
          red: fighter("Kittisak Jimjam Boxing", "Thailand", {
            gym: "Jimjam Boxing",
          }),
          blue: fighter("Hasnain Tiger Eye MMA", "Thailand", {
            gym: "Tiger Eye MMA",
          }),
          isMainEvent: true,
          result: "pending",
          sourceUrls: lsc0711Sources,
        }),
      ],
    },

    // ——— PAST: ONE FF 165 & Inner Circle 25 (Aug 7) ———
    {
      id: "one-ff-165",
      name: "ONE Friday Fights 165 & The Inner Circle 25",
      organizationId: "onefc",
      startTime: "2026-08-07T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Petninmungkorn SD Pet · Suakim upsets Anane",
      lastScrapedAt: scrapedAt,
      sourceUrls: [
        "https://www.onefc.com/events/one-friday-fights-165/",
        "https://www.onefc.com/news/one-friday-fights-165-main-event-result-petninmungkorn-survives-pets-challenge-to-extend-unbeaten-streak/",
        "https://www.beinsports.com/en-us/mixed-martial-arts/one-championship/articles/petninmungkorn-beats-teen-sensation-in-razor-close-battle-musaev-gets-first-round-ko-at-one-friday-fights-165-2026-08-08",
      ],
      bouts: [
        bout("one-ff-165-9", 1, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Strawweight",
          discipline: "Kickboxing",
          red: fighter("Tsubasa", "Japan"),
          blue: fighter("Peng Zihao", "China"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R1 2:56",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-8", 2, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Flyweight",
          red: fighter("Songpandin Chor Kaewwiset", "Thailand"),
          blue: fighter("Vincenzo Esposito", "Italy"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R2 2:22",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-7", 3, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Atomweight",
          red: fighter("Pettri Sitjaedang", "Thailand"),
          blue: fighter("Aung Tun Bo", "Myanmar"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-6", 4, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Strawweight",
          red: fighter("Superchamp Wutdychonburipraleasing", "Thailand"),
          blue: fighter("Attachai Looksuan", "Thailand"),
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R1 2:32",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-5", 5, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Bantamweight",
          red: fighter("Petanda Kiatyodying", "Thailand"),
          blue: fighter("Changthong M U Den", "Thailand"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R1 2:45",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-4", 6, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Strawweight",
          red: fighter("Tantawy Ahmed", "Egypt"),
          blue: fighter("Rawee Looksuan", "Thailand"),
          result: "red_win",
          method: "ko",
          resultDetail: "KO R2 0:39",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-3", 7, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Atomweight",
          red: fighter("Kom PK Saenchai", "Thailand"),
          blue: fighter("Monpraram Sitpetchalukan", "Thailand"),
          result: "red_win",
          method: "decision",
          resultDetail: "Unanimous Decision",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-2", 8, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Bantamweight",
          red: fighter("Ilyas Musaev", "Russia"),
          blue: fighter("Suksawat PK Saenchai", "Thailand"),
          isCoMain: true,
          result: "red_win",
          method: "ko",
          resultDetail: "KO R1 2:11",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-co-main-event-result-ilyas-musaevs-body-shot-folds-suksawat-in-one-round/",
          ],
        }),
        bout("one-ff-165-1", 9, {
          cardSection: "ONE Friday Fights 165",
          weightClass: "Atomweight",
          red: fighter("Petninmungkorn NamkangIceland", "Thailand"),
          blue: fighter("Pet Suanluangrodyok", "Thailand"),
          isMainEvent: true,
          result: "red_win",
          method: "decision",
          resultDetail: "Split Decision",
          sourceUrls: [
            "https://www.onefc.com/news/one-friday-fights-165-main-event-result-petninmungkorn-survives-pets-challenge-to-extend-unbeaten-streak/",
          ],
        }),
        bout("one-ic-25-4", 10, {
          cardSection: "The Inner Circle 25",
          weightClass: "Bantamweight Muay Thai World Title Eliminator",
          red: fighter("Suakim Pongsuphan PK", "Thailand"),
          blue: fighter("Nabil Anane", "Algeria"),
          isMainEvent: true,
          result: "red_win",
          method: "decision",
          resultDetail: "Split Decision",
          sourceUrls: [
            "https://www.onefc.com/news/i-actually-wobbled-him-suakim-recaps-his-career-defining-upset-win-over-nabil-anane-at-the-inner-circle-25/",
          ],
        }),
        bout("one-ic-25-3", 11, {
          cardSection: "The Inner Circle 25",
          weightClass: "Bantamweight",
          red: fighter("Abdulla Dayakaev", "Russia"),
          blue: fighter("Superlek Kiatmoo9", "Thailand"),
          isCoMain: true,
          result: "red_win",
          method: "tko",
          resultDetail: "TKO R2 0:39",
          sourceUrls: [
            "https://www.fightbookmma.com/one-friday-fights-165-results-nabil-anane-superlek/",
          ],
        }),
      ],
    },

    // ——— PAST: RWS / LSC Aug 8 ———
    {
      id: "rws-2026-08-08",
      name: "RWS Muay Thai — August 8",
      organizationId: "rws",
      startTime: "2026-08-08T19:10:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Saturday night card",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaytix.com/rws/2026-08-08"],
      bouts: [],
    },
    {
      id: "lsc-2026-08-08",
      name: "Lumpinee Super Champ — August 8",
      organizationId: "lumpinee",
      startTime: "2026-08-08T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "completed",
      mainCardSummary: "Phetnarin vs. Guo Zhonglei (132 lb)",
      lastScrapedAt: scrapedAt,
      sourceUrls: [
        "https://lumpineestadium.com/fights/lumpinee-super-champ-8-august-2026",
      ],
      bouts: [
        bout("lsc-0808-1", 1, {
          weightClass: "132 lbs",
          red: fighter("Phetnarin", "Thailand", { gym: "Sathian Muay Thai" }),
          blue: fighter("Guo Zhonglei", "China"),
          isMainEvent: true,
          sourceUrls: [
            "https://lumpineestadium.com/fights/lumpinee-super-champ-8-august-2026",
          ],
        }),
      ],
    },

    // ——— THIS WEEK: ONE FF 166 & Inner Circle 26 (Aug 14) ———
    {
      id: "one-ff-166",
      name: "ONE Friday Fights 166 & The Inner Circle 26",
      organizationId: "onefc",
      startTime: "2026-08-14T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Khunpon vs. Panpadej · Wanchainoi vs. Petnamkhong",
      lastScrapedAt: scrapedAt,
      sourceUrls: [
        "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
        "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
      ],
      bouts: [
        bout("one-ic-26-1", 1, {
          cardSection: "The Inner Circle 26",
          weightClass: "Atomweight",
          red: fighter("Nongnuk Sor Dechapan", "Thailand"),
          blue: fighter("Saya Ito", "Japan"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
          ],
        }),
        bout("one-ic-26-2", 2, {
          cardSection: "The Inner Circle 26",
          weightClass: "Atomweight",
          red: fighter("Bakjo Sitkhunma", "Thailand"),
          blue: fighter("Petsuphan Por Prajansi", "Thailand"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
          ],
        }),
        bout("one-ic-26-3", 3, {
          cardSection: "The Inner Circle 26",
          weightClass: "Lightweight",
          red: fighter("Petkhaokradong Lukjaomaesaithong", "Thailand"),
          blue: fighter("Vadzim Shapiatsiuk", "Belarus"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
          ],
        }),
        bout("one-ic-26-4", 4, {
          cardSection: "The Inner Circle 26",
          weightClass: "Bantamweight",
          red: fighter("Gingsanglek Wor Kumchamnarn", "Thailand", {
            gym: "PK Saenchai",
          }),
          blue: fighter("Dmitri Ramos", "United States"),
          isCoMain: true,
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
          ],
        }),
        bout("one-ic-26-5", 5, {
          cardSection: "The Inner Circle 26",
          weightClass: "Strawweight",
          red: fighter("Wanchainoi Pongsuphan PK", "Thailand"),
          blue: fighter("Petnamkhong Sor Maneekhot", "Laos"),
          isMainEvent: true,
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-the-inner-circle-26-on-august-14/",
          ],
        }),
        bout("one-ff-166-9", 6, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Bantamweight",
          discipline: "MMA",
          red: fighter("Chi Lu Lee", "Taiwan"),
          blue: fighter("Kenya Yamada", "Japan"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-8", 7, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Atomweight",
          red: fighter("Nongfahsai Pooksuphan PK", "Thailand"),
          blue: fighter("Zeynep Cetintas", "Turkey"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-7", 8, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Bantamweight",
          discipline: "MMA",
          red: fighter("Batochir Batsaikhan", "Mongolia"),
          blue: fighter("Mirmehti Miriyev", "Azerbaijan"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-6", 9, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Bantamweight",
          discipline: "Kickboxing",
          red: fighter("Arthur Klopp", "Germany"),
          blue: fighter("Gabriel Pereira", "Brazil"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-5", 10, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Atomweight",
          red: fighter("Aidangkoeychai Sitkaewprapon", "Thailand"),
          blue: fighter("Saipetlek Coachnatsamartmuaythai", "Thailand"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-4", 11, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Featherweight",
          red: fighter("Pet Sitchalongsak", "Thailand"),
          blue: fighter("Sompongchai Sit Dr.Charnchai", "Thailand"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-3", 12, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Flyweight",
          red: fighter("Kaewkangwan Torfunfarm", "Thailand"),
          blue: fighter("Babak Haghi", "Iran"),
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-2", 13, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Flyweight",
          red: fighter("Denkriangkrai Mavinn Muaythai", "Thailand"),
          blue: fighter("Abdessamie Rhenimi", "Morocco"),
          isCoMain: true,
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
        bout("one-ff-166-1", 14, {
          cardSection: "ONE Friday Fights 166",
          weightClass: "Flyweight",
          red: fighter("Khunpon Aekmuangnon", "Thailand", { gym: "Petchnumnoi" }),
          blue: fighter("Panpadej Looksuan", "Thailand", { gym: "NF Looksuan" }),
          isMainEvent: true,
          sourceUrls: [
            "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-166-on-august-14/",
          ],
        }),
      ],
    },

    // ——— THIS WEEK / WEEKEND: ONE Fight Night 46 (Aug 15 ICT) ———
    {
      id: "one-fn-46",
      name: "ONE Fight Night 46: Hemetsberger vs. Diachkova",
      organizationId: "onefc",
      startTime: "2026-08-15T08:00:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Hemetsberger vs. Diachkova (strawweight MT title)",
      lastScrapedAt: scrapedAt,
      sourceUrls: [
        "https://www.onefc.com/events/onefightnight46/",
        "https://www.onefc.com/news/how-to-watch-one-fight-night-46-hemetsberger-vs-diachkova-live/",
      ],
      bouts: [
        bout("one-fn46-1", 1, {
          weightClass: "Bantamweight",
          discipline: "Kickboxing",
          red: fighter("Denis Souza Jr.", "Brazil"),
          blue: fighter("Elbrus Osmanov", "Russia"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-2", 2, {
          weightClass: "Atomweight",
          discipline: "MMA",
          red: fighter("Natalie Salcedo", "United States"),
          blue: fighter("Magdalena Czaban", "Poland"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-3", 3, {
          weightClass: "Featherweight",
          discipline: "Submission Grappling",
          red: fighter("Ruan Alvarenga", "Brazil"),
          blue: fighter("Meyram Maquine Alves", "Brazil"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-4", 4, {
          weightClass: "Flyweight",
          discipline: "MMA",
          red: fighter("Viet Anh Do", "New Zealand"),
          blue: fighter("Davi Brandao", "Brazil"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-5", 5, {
          weightClass: "Atomweight",
          discipline: "Kickboxing",
          red: fighter("Kana Morimoto", "Japan"),
          blue: fighter("Yu Yau Pui", "Hong Kong"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-6", 6, {
          weightClass: "Bantamweight",
          discipline: "MMA",
          red: fighter("Jhanlo Mark Sangiao", "Philippines"),
          blue: fighter("Marcos Aurelio", "Brazil"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-7", 7, {
          weightClass: "Featherweight",
          discipline: "Kickboxing",
          red: fighter("Nico Carrillo", "Scotland"),
          blue: fighter("Zhou Jiaqiang", "China"),
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-8", 8, {
          weightClass: "Bantamweight",
          red: fighter("Nontachai Jitmuangnon", "Thailand"),
          blue: fighter("Kiamran Nabati", "Russia"),
          isCoMain: true,
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
        bout("one-fn46-9", 9, {
          weightClass: "Strawweight Muay Thai World Championship",
          red: fighter("Stella Hemetsberger", "Austria"),
          blue: fighter("Natalia Diachkova", "Russia"),
          isMainEvent: true,
          sourceUrls: ["https://www.onefc.com/events/onefightnight46/"],
        }),
      ],
    },

    // ——— THIS WEEK: RWS / LSC Aug 15 ———
    {
      id: "rws-2026-08-15",
      name: "RWS Muay Thai — August 15",
      organizationId: "rws",
      startTime: "2026-08-15T19:10:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://muaytix.com/rws/schedule",
        "https://muaytix.com/rajadamnern-stadium-tickets/august-2026",
      ],
      bouts: [],
    },
    {
      id: "lsc-2026-08-15",
      name: "Lumpinee Super Champ — August 15",
      organizationId: "lumpinee",
      startTime: "2026-08-15T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaythaitickets.com/lumpinee-stadium-events/"],
      bouts: [],
    },

    // ——— LATER AUGUST: schedule confirmed ———
    {
      id: "one-ff-167",
      name: "ONE Friday Fights 167 & The Inner Circle 27",
      organizationId: "onefc",
      startTime: "2026-08-21T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaythaitickets.com/lumpinee-stadium-events/"],
      bouts: [],
    },
    {
      id: "rws-2026-08-22",
      name: "RWS Muay Thai — August 22",
      organizationId: "rws",
      startTime: "2026-08-22T19:10:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaytix.com/rws/schedule"],
      bouts: [],
    },
    {
      id: "lsc-2026-08-22",
      name: "Lumpinee Super Champ — August 22",
      organizationId: "lumpinee",
      startTime: "2026-08-22T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://muaythaitickets.com/etn/lsc-lumpinee-super-champ-traditional-muay-thai-saturday-fight-22-august-2026/",
      ],
      bouts: [],
    },
    {
      id: "one-ff-168",
      name: "ONE Friday Fights 168 & The Inner Circle 28",
      organizationId: "onefc",
      startTime: "2026-08-28T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaythaitickets.com/lumpinee-stadium-events/"],
      bouts: [],
    },
    {
      id: "rws-2026-08-29",
      name: "RWS Muay Thai — August 29",
      organizationId: "rws",
      startTime: "2026-08-29T19:10:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaytix.com/rws/schedule"],
      bouts: [],
    },
    {
      id: "lsc-2026-08-29",
      name: "Lumpinee Super Champ — August 29",
      organizationId: "lumpinee",
      startTime: "2026-08-29T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: ["https://muaythaitickets.com/lumpinee-stadium-events/"],
      bouts: [],
    },
  ];
}

/**
 * Verified-only BJJ / submission grappling tournament dataset.
 * Tournaments announce brackets shortly before competition day, so these
 * are schedule-only entries (`cardPending: true`) until matchups are public —
 * same convention as the Muay Thai "card TBA" events above.
 */
export function buildBjjEvents(scrapedAt = new Date().toISOString()): Event[] {
  const events: Omit<Event, "sport">[] = [
    {
      id: "iris-2026-08-29",
      name: "2026 IRIS Jiu-Jitsu Championship Bangkok",
      organizationId: "iris",
      startTime: "2026-08-29T09:00:00+07:00",
      venue: "Venue TBA",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Gi & No-Gi · Kids, Adults, Masters divisions",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://jiujitsublog.com/bjj-tournaments/bangkok",
        "https://smoothcomp.com/en/event/32094",
      ],
      bouts: [],
    },
    {
      id: "afg-2026-10-24",
      name: "AFG Open October Eclipse 2026",
      organizationId: "afg",
      startTime: "2026-10-24T10:00:00+07:00",
      venue: "Imperial World Samrong",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Gi & No-Gi · IBJJF ruleset · Absolute Pro division",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://sportsbracket.org/events/afg-open-october-eclipse-2026",
        "https://afg-open.com/",
      ],
      bouts: [],
    },
    {
      id: "adcc-2026-09-12",
      name: "2026 ADCC Submission Fighting World Championship",
      organizationId: "adcc",
      startTime: "2026-09-12T10:00:00+02:00",
      venue: "Tauron Arena Kraków",
      city: "Kraków",
      country: "Poland",
      status: "upcoming",
      mainCardSummary: "No-Gi · weight-class brackets + Absolute divisions",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://www.grapplerhq.com/events/adcc-worlds/",
        "https://www.flograppling.com/articles/14439885-confirmed-adcc-worlds-coming-to-poland-in-2026-venue-dates-set",
        "https://adcombat.com/adcc-world-championship-2026-announced/",
      ],
      bouts: [],
    },
  ];
  return events.map((e) => ({ ...e, sport: "BJJ" }));
}

/**
 * Verified-only MMA / boxing dataset. Only the confirmed headline bout is
 * listed for each card — undercards have not been officially announced, so
 * `mainCardSummary` and the single bout reflect exactly what's sourced.
 */
export function buildMmaBoxingEvents(scrapedAt = new Date().toISOString()): Event[] {
  const ufc333Sources = ["https://en.wikipedia.org/wiki/UFC_333"];
  const garciaBennSources = [
    "https://www.espn.com/boxing/story/_/id/49368276/garcia-defend-wbc-welterweight-title-vs-benn-sept-12-vegas",
    "https://www.skysports.com/boxing/news/12183/13561973/conor-benn-vs-ryan-garcia-wbc-welterweight-title-fight-announced-in-las-vegas-on-september-12",
    "https://www.boxingscene.com/articles/ryan-garcia-conor-benn-fight-confirmed-for-september-12-in-las-vegas",
  ];

  return [
    {
      id: "ufc-333",
      name: "UFC 333: Volkanovski vs. Evloev",
      organizationId: "ufc",
      sport: "MMA",
      startTime: "2026-10-24T18:00:00+04:00",
      venue: "Etihad Arena",
      city: "Abu Dhabi",
      country: "United Arab Emirates",
      status: "upcoming",
      mainCardSummary: "Volkanovski vs. Evloev (Featherweight Title)",
      lastScrapedAt: scrapedAt,
      sourceUrls: ufc333Sources,
      bouts: [
        bout("ufc-333-1", 1, {
          weightClass: "Featherweight Title",
          discipline: "MMA",
          rounds: 5,
          red: fighter("Alexander Volkanovski", "Australia"),
          blue: fighter("Movsar Evloev", "Russia"),
          isMainEvent: true,
          sourceUrls: ufc333Sources,
        }),
      ],
    },
    {
      id: "garcia-vs-benn-2026-09-12",
      name: "Ryan Garcia vs. Conor Benn",
      organizationId: "zuffaboxing",
      sport: "Boxing",
      startTime: "2026-09-12T19:00:00-07:00",
      venue: "T-Mobile Arena",
      city: "Las Vegas",
      country: "United States",
      status: "upcoming",
      mainCardSummary: "Garcia vs. Benn (WBC Welterweight World Title)",
      lastScrapedAt: scrapedAt,
      sourceUrls: garciaBennSources,
      bouts: [
        bout("garcia-benn-1", 1, {
          weightClass: "WBC Welterweight World Title",
          discipline: "Boxing",
          rounds: 12,
          red: fighter("Ryan Garcia", "United States"),
          blue: fighter("Conor Benn", "United Kingdom"),
          isMainEvent: true,
          sourceUrls: garciaBennSources,
        }),
      ],
    },
  ];
}
