# RINGCARD

Mobile-first Muay Thai fight schedule — event cards, filters, and live results from RWS, ONE Championship, Lumpinee Super Champ, Max Muay Thai, Fairtex, and Channel 7.

## Stack

- Next.js (App Router)
- Material UI + Material Icons
- date-fns

## Develop

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub and import the repo in Vercel (or `vercel --prod`).

## Data

`GET /api/events` merges:

- **Bangkok (curated):** ONE, RWS, Lumpinee Super Champ
- **Phuket (live scrape):** Bangla + Patong via [FT Muay Thai Tickets](https://ftmuaythaitickets.com/) WooCommerce Store API
- **Chiang Mai (live scrape + cadence):** fight list from [Sorying Arena](https://www.soryingarena.com/), filled out with the published Mon-Sat 21:00 schedule

Statuses resolve from the Asia/Bangkok clock. Timeframe filters use that same clock, with a ±3 month visibility window. Response includes a `scrapes` array so you can see if each source succeeded.
