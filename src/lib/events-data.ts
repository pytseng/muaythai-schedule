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

/**
 * Verified-only live dataset (as of July 15, 2026).
 * Fabricated matchups have been removed. Upcoming RWS/LSC dates without
 * a published card are listed with `cardPending: true` and empty bouts.
 */
export function buildLiveEvents(scrapedAt = new Date().toISOString()): Event[] {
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
  const ff162Sources = [
    "https://www.onefc.com/news/full-card-revealed-for-one-friday-fights-162-on-july-17/",
    "https://lumpineestadium.com/fights/one-friday-fights-17-july-2026",
  ];
  const fn45Sources = [
    "https://www.onefc.com/events/onefightnight45/",
    "https://lumpineestadium.com/fights/one-fight-night-18-july-2026",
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

    // ——— UPCOMING: ONE FF 162 & Inner Circle 22 ———
    {
      id: "one-ff-162",
      name: "ONE Friday Fights 162 & The Inner Circle 22",
      organizationId: "onefc",
      startTime: "2026-07-17T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Kongklai vs. Adam Benwarwar · Di Bella vs. Zhang title",
      lastScrapedAt: scrapedAt,
      sourceUrls: ff162Sources,
      bouts: [
        bout("one-ic-22-1", 1, {
          cardSection: "The Inner Circle 22",
          weightClass: "Bantamweight",
          discipline: "Kickboxing",
          red: fighter("Yuki Yoza", "Japan"),
          blue: fighter("Ben Woolliss", "United Kingdom"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ic-22-2", 2, {
          cardSection: "The Inner Circle 22",
          weightClass: "Bantamweight",
          red: fighter("Sonrak", "Myanmar"),
          blue: fighter("Wuttikrai", "Thailand"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ic-22-3", 3, {
          cardSection: "The Inner Circle 22",
          weightClass: "Lightweight",
          red: fighter("Kompikart", "Thailand"),
          blue: fighter("Mustafa Al-Tekreeti", "Iraq"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ic-22-4", 4, {
          cardSection: "The Inner Circle 22",
          weightClass: "Openweight",
          discipline: "Submission Grappling",
          red: fighter("Helena Crevar", "United States"),
          blue: fighter("Paige Ivette Clymer", "United States"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ic-22-5", 5, {
          cardSection: "The Inner Circle 22",
          weightClass: "Strawweight Kickboxing World Championship",
          discipline: "Kickboxing",
          red: fighter("Jonathan Di Bella", "Canada"),
          blue: fighter("Zhang Peimian", "China"),
          isMainEvent: true,
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-9", 6, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Atomweight",
          red: fighter("Mia Trevorrow", "Australia"),
          blue: fighter("Magdalena Pircher", "Austria"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-8", 7, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Bantamweight",
          discipline: "MMA",
          red: fighter("Mathieu Greco", "Italy"),
          blue: fighter("Eldiyar Alymseiitov", "Kyrgyzstan"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-7", 8, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Strawweight",
          discipline: "Kickboxing",
          red: fighter("Isaiah Badato", "Australia"),
          blue: fighter("Ryunosuke Omori", "Japan"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-6", 9, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Flyweight",
          red: fighter("Petubon Sor Teanchai", "Thailand"),
          blue: fighter("Lerdsila Jitmuangnon", "Thailand"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-5", 10, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Lightweight",
          red: fighter("Jaxson Hayman", "Australia"),
          blue: fighter("Liu Quan", "China"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-4", 11, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Strawweight",
          red: fighter("Singsuek Sakanupong", "Thailand"),
          blue: fighter("Watcharaphon Risingmuaythai", "Thailand"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-3", 12, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Flyweight",
          red: fighter("Buakaew Sor Sor Pakorn", "Thailand"),
          blue: fighter("Aldo Cruz", "Mexico"),
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-2", 13, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Flyweight",
          red: fighter("Khunponnoi Sor Sommai", "Thailand"),
          blue: fighter("Gregor Thom", "Scotland"),
          isCoMain: true,
          sourceUrls: ff162Sources,
        }),
        bout("one-ff-162-1", 14, {
          cardSection: "ONE Friday Fights 162",
          weightClass: "Bantamweight",
          red: fighter("Kongklai Sor Sommai", "Thailand", { gym: "Sor Sommai" }),
          blue: fighter("Adam Benwarwar", "Morocco"),
          isMainEvent: true,
          sourceUrls: ff162Sources,
        }),
      ],
    },

    // ——— UPCOMING: ONE Fight Night 45 ———
    {
      id: "one-fn-45",
      name: "ONE Fight Night 45: Lessei vs. Rabah",
      organizationId: "onefc",
      startTime: "2026-07-18T08:00:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Luke Lessei vs. Mohamed Younes Rabah",
      lastScrapedAt: scrapedAt,
      sourceUrls: fn45Sources,
      bouts: [
        bout("one-fn45-1", 1, {
          weightClass: "Flyweight",
          discipline: "MMA",
          red: fighter("Sanzhar Zakirov", "Uzbekistan"),
          blue: fighter("Ruslan Satiev", "Russia"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-2", 2, {
          weightClass: "Strawweight",
          discipline: "MMA",
          red: fighter("Ayaka Miura", "Japan"),
          blue: fighter("Victoria Souza", "Brazil"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-3", 3, {
          weightClass: "Flyweight",
          red: fighter("Black Panther", "Thailand"),
          blue: fighter("Sean Climaco", "United States"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-4", 4, {
          weightClass: "Strawweight",
          discipline: "MMA",
          red: fighter("Bokang Masunyane", "South Africa"),
          blue: fighter("Lee Seung Cheol", "South Korea"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-5", 5, {
          weightClass: "Bantamweight",
          red: fighter("Felipe Lobo", "Brazil"),
          blue: fighter("Dmitrii Kovtun", "Russia"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-6", 6, {
          weightClass: "Atomweight",
          discipline: "MMA",
          red: fighter("Jihin Radzuan", "Malaysia"),
          blue: fighter("Anastasia Nikolakakos", "Canada"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-7", 7, {
          weightClass: "Flyweight",
          discipline: "MMA",
          red: fighter("Lito Adiwang", "Philippines"),
          blue: fighter("Antonio Cesar", "Brazil"),
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-8", 8, {
          weightClass: "Flyweight",
          red: fighter("Suablack Tor Pran49", "Thailand"),
          blue: fighter("Stephen Irvine", "Scotland"),
          isCoMain: true,
          sourceUrls: fn45Sources,
        }),
        bout("one-fn45-9", 9, {
          weightClass: "Featherweight",
          red: fighter("Luke Lessei", "United States"),
          blue: fighter("Mohamed Younes Rabah", "Algeria"),
          isMainEvent: true,
          sourceUrls: fn45Sources,
        }),
      ],
    },

    // ——— UPCOMING: schedule confirmed, bout cards not published yet ———
    {
      id: "rws-2026-07-18",
      name: "RWS Muay Thai — July 18",
      organizationId: "rws",
      startTime: "2026-07-18T19:00:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://muaytix.com/rws-rajadamnern-world-series/schedule",
        "https://luimuaythai.com/stadium-locations/rws/",
      ],
      bouts: [],
    },
    {
      id: "lsc-2026-07-18",
      name: "Lumpinee Super Champ — July 18",
      organizationId: "lumpinee",
      startTime: "2026-07-18T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://lumpineestadium.com/event/lumpinee-super-fight-saturday/2026-07-18-18-30",
      ],
      bouts: [],
    },
    {
      id: "rws-2026-07-25",
      name: "RWS Muay Thai — July 25",
      organizationId: "rws",
      startTime: "2026-07-25T19:00:00+07:00",
      venue: "Rajadamnern Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://muaytix.com/rws-rajadamnern-world-series/schedule",
        "https://luimuaythai.com/stadium-locations/rws/",
      ],
      bouts: [],
    },
    {
      id: "lsc-2026-07-25",
      name: "Lumpinee Super Champ — July 25",
      organizationId: "lumpinee",
      startTime: "2026-07-25T18:30:00+07:00",
      venue: "Lumpinee Boxing Stadium",
      city: "Bangkok",
      country: "Thailand",
      status: "upcoming",
      mainCardSummary: "Fight card TBA",
      lastScrapedAt: scrapedAt,
      cardPending: true,
      sourceUrls: [
        "https://lumpineestadium.com/event/lumpinee-super-fight-saturday/2026-07-25-18-30",
      ],
      bouts: [],
    },
  ];
}
