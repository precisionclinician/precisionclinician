# Precision Clinician Psychiatry

Patient-facing outpatient psychiatric clinic website for **Precision Clinician Psychiatry** (`precisionclinicianpsychiatry.com`), built with React 19, Vite, Tailwind CSS v4, and Express (`server.ts`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` if you want to configure optional email or scheduling notification webhooks locally.
3. Start the Express + Vite development server on port `3000`:
   ```bash
   npm run dev
   ```

## Production Build & Start

Build the client bundle and prerender all 24 clinic routes plus `/404.html`:

```bash
npm run build
npm run start
```

Type-check strict TypeScript across client, shared SEO modules, and server:

```bash
npm run lint
```

## Deploying to Vercel

- `vercel.json` is configured with `outputDirectory: "dist"`, `cleanUrls: true`, `trailingSlash: false`, and immutable cache headers for `/images`, `/fonts`, and `/assets`.
- During `npm run build`, `vite.config.ts` prerenders static HTML files for every valid route in `src/shared/seoRoutes.ts` and writes `dist/404.html` so unknown URLs return HTTP `404` instead of soft 404s.
- The `POST /api/appointments` endpoint runs inside `server.ts` when hosted on Node (`npm run start`). If deploying purely statically on Vercel without Node, move the `/api/appointments` handler into a Vercel Serverless Function at `api/appointments.ts`.

## Completing Clinic Details in `src/data/siteConfig.ts`

All verifiable clinic facts default to `null` in `src/data/siteConfig.ts` so the site never displays invented provider names, credentials, fees, insurances, or reviews. Any UI block tied to a `null` field remains hidden until populated:

1. Open `src/data/siteConfig.ts`.
2. Fill in verified values marked with `// TODO:` comments:
   - `providerName`, `credentials`, `boardCertification`, `npi`
   - `licensedStates`, `careFormat`, `ageGroups`
   - `phone`, `address`, `city`, `state`, `officeHours`
   - `acceptedInsurances`, `selfPayFees` (`firstVisit`, `followUp`)
   - `firstVisitLength`, `followUpLength`, `newPatientsAccepted`
   - `controlledSubstancePolicy`, `googleReviewsUrl`, `testimonials`, `socialLinks`
3. Review the four template policy pages (`/privacy-policy`, `/hipaa-notice`, `/terms`, `/accessibility`) with a healthcare attorney before launch.
4. Rebuild with `npm run build`.

## Local SEO & Google Business Profile Checklist

Once `city`, `state`, `address`, `phone`, and `officeHours` are populated in `src/data/siteConfig.ts`:

- Keep your clinic Name, Address, and Phone number (NAP) identical across `siteConfig.ts`, your Google Business Profile, Psychology Today, and medical directories (`MedicalClinic` JSON-LD automatically pulls from `siteConfig.ts`).
- When `city` and `state` are set, page titles on `/` and service pages automatically incorporate local geo qualifiers and `PostalAddress` structured data.
- Add your verified Google Business Profile review URL to `googleReviewsUrl` and any written patient feedback (with documented consent) to `testimonials`.

## Replacing Photographs

All website photography is stored in `/public/images/` as responsive WebP variants (`800w`, `1280w`, `1920w`) alongside `og-image-1200x630.webp`:

- `hero-psychiatry-session-{800,1280,1920}.webp`
- `services-consult-{800,1280,1920}.webp`
- `telepsychiatry-visit-{800,1280,1920}.webp`
- `evaluation-approach-{800,1280,1920}.webp`
- `about-clinic-{800,1280,1920}.webp`
- `cta-band-{800,1280,1920}.webp`
- `og-image-1200x630.webp`

Replace all three WebP widths using matching filenames and update `width`/`height`/`alt` in `src/components/ResponsivePicture.tsx` if aspect ratios change. Keep `hero-psychiatry-session-1920.webp` under 180 KB for fast LCP.

## Adding New Clinic Pages

1. Add the route key and SEO definition in `src/shared/seoRoutes.ts`.
2. Add the matching URL entry in `public/sitemap.xml`.
3. Register the view in `src/App.tsx` and link to it from navigation or hub pages.
4. Run `npm run build` to verify prerendering and type-checking.
