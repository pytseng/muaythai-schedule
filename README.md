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

`GET /api/events` returns venue cards with statuses resolved from the current Asia/Bangkok date. Timeframe filters (Today / This week / This month) use that same live clock, with a ±3 month visibility window.
