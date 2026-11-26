# PedalPro Cycling – React + Node website

Cycle rental & coaching website for **PedalPro Cycling, Worli Seaface (Worli Promenade), Mumbai**.

| Page | URL |
|---|---|
| Landing page | `/` |
| Gear cycles (₹300 / 1 hr, ₹500 / 2 hrs) | `/gear-cycle-rental-worli` |
| Non-gear cycles (₹250 / 1 hr, ₹350 / 2 hrs) | `/non-gear-cycle-rental-worli` |
| Electric / EV cycles (₹500 / 1 hr, ₹600 / 2 hrs) | `/electric-cycle-rental-worli` |
| Cycling coaching (coach photos + contact + enquiry form) | `/cycling-coaching-mumbai` |

The price calculator is on **every** page.

## Requirements
Node.js 18 or newer (https://nodejs.org). No database needed.

## Run it

```bash
cd pedalpro-cycling
npm run setup        # installs everything (root + frontend + backend) - run once
npm run dev          # development  ->  open http://localhost:5173
```

### Production mode (what you deploy)
```bash
npm run setup        # once
npm run build        # builds the React app
npm start            # serves site + API + SEO tags  ->  http://localhost:5000
```
(`npm run prod` does build + start in one go.)

## Things you should edit
1. **`shared/siteData.json`** – the ONE file for prices, phone, email, address, coach name/phone/bio, FAQs and keywords. Change it, then rebuild (`npm run build`) and restart.
2. **Coach photos** – replace `frontend/public/images/coaching/coach-1.jpg … coach-6.jpg` with real photos of the coach teaching students (same filenames). They are currently placeholder copies of your existing photos.
3. **Coach details** – `coaching.coach` in `shared/siteData.json` (name, phone, WhatsApp, bio). It currently uses the business number.
4. **Electric cycle photo** – the EV page uses an illustration. Add a photo to `frontend/public/images/` and list it under `ev` → `images` in `siteData.json`.
5. **Map pin** – set the exact `business.geo` latitude/longitude from Google Maps (the current value is approximate).
6. **`backend/.env`** – set `SITE_URL=https://your-domain.com` before going live (used for canonical links and the sitemap) and change `ADMIN_KEY`.

## SEO included
- Real URLs per page (no `#`), unique title / description / keywords per page
- The Node server injects those tags into the HTML so Google, WhatsApp, Facebook etc. see them without running JavaScript
- JSON-LD structured data: LocalBusiness/BicycleStore, Service + Offers (prices), FAQPage, Breadcrumbs
- `/sitemap.xml` and `/robots.txt` generated automatically
- Open Graph / Twitter cards, canonical URLs, geo tags, image alt text, lazy-loaded and compressed images, gzip
- Keyword-rich, human-readable content (Worli Promenade, Worli Seaface, Bandra-Worli Sea Link, Haji Ali, Marine Drive …)

After deploying: submit `https://your-domain.com/sitemap.xml` in Google Search Console and claim/optimise your Google Business Profile.

## Saved enquiries
Calculator and coaching-form enquiries are saved to `backend/data/enquiries.json`.
View them: `GET /api/enquiries` with header `x-admin-key: <ADMIN_KEY from .env>`.

## Structure
```
shared/     siteData.json (content) + seo.js (SEO helpers used by server & app)
backend/    Express server (API, sitemap, robots, SEO injection, serves the build)
frontend/   React + Vite + Tailwind app
```
