# Muses Nails — Marketing Website

Production-ready marketing site for Muses Nails, 437 N Country Rd Unit E, Saint James, NY 11780.
Next.js 16 (App Router) + Tailwind CSS v4, fully static, built for Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all routes prerendered static)
```

## Structure

| Route | Purpose |
|---|---|
| `/` | Hero, services preview, standards, review themes, gallery teaser, location, CTA |
| `/services` | Full menu and pricing by category, FAQ (FAQPage schema) |
| `/gallery` | Filterable work gallery (Gel-X, Dip, Nail Art, Pedicures) |
| `/about` | Story, sanitation standards, team |
| `/contact` | Appointment request form, call/text CTAs, deferred map, hours |

Business facts (NAP, hours, socials) live in one place: `lib/business.ts`.
Service menu and pricing: `lib/services.ts`. Gallery items: `lib/gallery.ts`.

---

## LAUNCH CHECKLIST — do all of this before going live

### 1. Confirm with the salon (facts currently placeholder / unverified)

- [ ] **Every price** in `lib/services.ts` — all figures are realistic Long Island
      placeholders, none confirmed by Muses Nails
- [ ] **Technician roster** in `lib/business.ts` (`TEAM`) — "Mia", "Grace",
      "Lena" are placeholder names; replace with real names, roles, specialties
- [ ] **Texting** — confirm (631) 686-5512 receives SMS; if not, remove the
      `sms:` links (`lib/business.ts`, StickyCallBar, Contact page)
- [ ] **Facebook page URL** — `lib/business.ts` guesses
      `facebook.com/musesnailspa`; copy the real URL from their page
- [ ] **Parking note** on Contact/ContactBlock ("free parking outside the door")
- [ ] **Geo coordinates** in `lib/business.ts` — verify against the Google
      Business Profile pin
- [ ] **Gift card policy** — site says "any amount, no expiration"; confirm
- [ ] **Walk-in policy wording** — "walk-ins welcome when chairs are open"
- [ ] **Review themes** on the home page — once approved, replace the three
      theme cards with verbatim Google reviews (see TODO in
      `components/ReviewCard.tsx`)

### 2a. Add the logo (one file, no code changes)

Save the logo as **`public/images/logo.png`** (`.svg`, `.jpg`, and `.webp` also
work — first match wins, in that order). On the next build it automatically:

- appears in the header top-left, next to the "Muses Nails" wordmark
- becomes the favicon and the Apple touch icon

Dimensions are read out of the file at build time, so there is no layout shift.
Until the file exists the header shows the wordmark alone and the site uses the
browser's default icon — nothing breaks.

Prefer a transparent PNG or an SVG. The mark renders 40px tall (48px on
desktop), shrinking slightly once the header goes into its scrolled state.

Wiring lives in `lib/logo.ts`. Note: `app/favicon.ico` was deleted on purpose —
a file there overrides the metadata icon and would beat the logo.

**Site colours are not yet matched to the logo.** The whole palette is nine
tokens at the top of `app/globals.css` (`@theme`); re-theming means editing
those values only. Recheck contrast after any change — the current ratios are
recorded in the comment directly above them.

### 2. Replace placeholder images (all stock, all in `/public/images`)

| File | Replace with |
|---|---|
| `hero.jpg` | Technician doing a manicure in the Muses studio (portrait, 1200×1500) |
| `studio.jpg` | Interior of the actual studio |
| `services/gel-manicure.jpg` | Finished gel manicure by Muses |
| `services/gel-x.jpg` | Gel-X set by Muses |
| `services/spa-pedicure.jpg` | Spa pedicure chair / jasmine soak |
| `services/nail-art.jpg` | Hand-painted art by Muses |
| `gallery/g1.jpg – g11.jpg` | Real client sets; update captions + alt text in `lib/gallery.ts` |
| `team/tech-1.jpg – tech-3.jpg` | Real technician headshots |

Keep the same filenames and roughly the same aspect ratios and nothing else changes.

### 3. The form — ONE ACTION REQUIRED

Appointment requests post to FormSubmit and land in `nmmedina08@icloud.com`
(set as `FORM_INBOX` in `lib/business.ts`).

**FormSubmit activates per domain, not just per email address.** The live
`muses-nails.vercel.app` form has already triggered its activation email.

- [ ] Open the FormSubmit email in `nmmedina08@icloud.com` and click
      **"Activate Form"**. Until that click, every submitted request fails and
      the visitor sees the "call or text us instead" fallback.
- [ ] Send a test request from the live site afterward to confirm it arrives
- [ ] Expect this again on any new domain (a custom domain counts as new), and
      again if `FORM_INBOX` changes when the salon takes over

Debugging note: on failure the form logs FormSubmit's own message to the
browser console, which distinguishes a pending activation from a real outage.

### 4. Domain and deploy

Already set up: the repo is `MinutemenMarketing/MusesNails` and the Vercel
project `muses-nails` is connected to it, so pushing to `main` deploys to
production automatically. Live at https://muses-nails.vercel.app

To deploy manually instead: `npx vercel deploy --prod`

- [ ] Purchase the domain and set `SITE_URL` in `lib/business.ts`
      (currently `https://www.musesnailsny.com` as a placeholder)
- [ ] Add the custom domain in Vercel → Domains, update DNS
- [ ] Re-activate the booking form for the new domain (see section 3)
- [ ] After deploy: verify `/sitemap.xml` and `/robots.txt` resolve on the
      production domain

### 5. Local SEO

- [ ] Confirm NAP on the site matches the Google Business Profile exactly
- [ ] Add the website URL to the Google Business Profile
- [ ] Submit the sitemap in Google Search Console
- [ ] Validate schema at search.google.com/test/rich-results
      (NailSalon on every page, FAQPage on /services)
- [ ] Link the site from the Instagram bio (@musesnailspa) and Facebook page

### 6. Final QA on production

- [ ] Tap-test `tel:` and `sms:` links on a real phone
- [ ] Check 375 px, 768 px, 1440 px layouts
- [ ] Run Lighthouse on the production URL (target 95+ all categories)
- [ ] Test the appointment form end to end
