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

`GET /api/events` simulates a daily scrape of venue cards. Dataset is anchored to **July 15, 2026** with a ±3 month visibility window.
