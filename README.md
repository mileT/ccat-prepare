# CCAT Prepare

Unofficial practice app for the Canadian Cognitive Abilities Test (CCAT-7), used in many Canadian gifted-program screenings.

Practice is split into the same three batteries as the real exam: Verbal, Quantitative, and Nonverbal, with all nine question types. Sign-in is required to open the question bank.

Live site: https://ccat-prepare.pages.dev/

This app is not affiliated with the CCAT publisher or any school board.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add Firebase web keys to `.env.local` and enable Google (and other providers) in the Firebase console.

## Deploy

```bash
npm run deploy
```
