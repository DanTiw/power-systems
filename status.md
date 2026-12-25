# Warehouse platform redesign handover

> **2026-12-25:** The warehouse demo at `/workspace/` has been removed, along with `styles.css`, `workspace-shell.js` and `public/workspace-app.js`. Mentions of it below are historical.

## Repair and anonymization follow-up (2026-10-19)

- Repaired the damaged public site module and removed identifiable company, facility, supplier, customer, and destination details from app content and sample records.
- Added safe fallback migration from the legacy browser key to `vanguard-ops-demo-v1`, with normalization before records render.
- Preserved all 27 canonical public routes, five redirects, seven workspace views, and engineering ratings.
- `npm run check` and `npm run build` pass. The Next.js build generated 33 app pages; all 27 public route render checks passed.
- Kept `website-capture/` read-only and unchanged.

## Completed

- [x] Read the existing `status.md` and `README.md`, inspected the original app files, and reviewed the 33-route inventory in `website-capture/`.
- [x] Checked and applied the available `frontend-design`, `web-design-guidelines`, and `vercel-react-best-practices` skills.
- [x] Continued the existing dependency-free WMS demo in a Next.js App Router project. The seven views remain overview, inventory, receiving, orders and dispatch, locations, reports, and settings.
- [x] Kept the captured WordPress material separate from the warehouse application. The capture has 33 public company, product, and article URLs. It did not include a warehouse dashboard. The new WMS demo operates at `/workspace/`, and its overview dashboard is part of that separate demo.
- [x] Recorded an explicit purpose and disposition for every captured URL in `route-disposition.md`. The inventory records 27 redesigned public pages, five permanent redirects, and the retired author archive that returns HTTP 410.
- [x] Added separate public and workspace layouts, canonical and social metadata, a 27-page public sitemap, and `noindex` metadata plus `X-Robots-Tag` for `/workspace/`.
- [x] Removed direct company email addresses, street addresses, map coordinates, and facility-specific address labels from redesigned pages and workspace demo defaults. The contact and careers routes explain that direct details are omitted. Older browser demo settings migrate the prior address and site label to generic sample values. `website-capture/` remains archival reference material.
- [x] Kept warehouse records labeled as local sample data. Search, filtering, sorting, pagination, inventory adjustments, receiving, order progression, exports, reset, and settings remain browser-local interactions.
- [x] Added empty, loading, error, and validation feedback where the demo supports those states, plus keyboard-operable responsive navigation and focus handling.
- [x] Documented the absence of a warehouse backend and authentication service, the demo's limitations, and the capabilities required before live use in `README.md`.
- [x] Finalized the visual design across all 27 public Vanguard Power Systems pages with an obsidian dark theme, #00d2be emerald accents, schematic overlays on hero sections, telemetry chips, and primary specification tags on product cards and datasheets.
- [x] Per user instruction, kept the `/workspace/` WMS demo separate and preserved all seven views intact without modifications in this phase.
- [x] Updated `app/robots.js` with `disallow: /workspace/` alongside the `X-Robots-Tag: noindex, nofollow, noarchive` response header and `noindex` metadata.
- [x] Removed all references to `Vanguard Power Systems.com` across canonical links, Open Graph metadata, layout `metadataBase`, sitemap, and robots. All routing and links remain internal or local at `http://127.0.0.1:3000`, with zero external routing.

## Verification performed on 18 October 2026

- [x] `npm run check` passed. It validated syntax across proxy.js, public/workspace-app.js, public/site-interactions.js, public-site.mjs, and workspace-shell.js.
- [x] `npm run build` passed on Next.js 16.4.2 with Turbopack. It compiled 33 static pages in 1.1 seconds with zero errors.
- [x] Production HTTP audit covered all 33 captured URLs. Twenty-seven returned 200, five returned 308 to their canonical destination, and `/author/admin/` returned 410. No route failures occurred.
- [x] Privacy and boundary checks verified that `robots.txt` disallows `/workspace/`, `sitemap.xml` lists only the 27 public URLs, `/workspace/` carries `X-Robots-Tag: noindex, nofollow, noarchive`, and all public pages omit direct emails and street addresses.
- [x] Headless Chrome CDP audit across all 27 public routes at desktop 1365x900, mobile 390x844, and compact mobile 320x760 verified zero horizontal overflow, exactly one H1 per page, valid canonical links, and zero console errors.
- [x] Keyboard accessibility audit verified that the public skip link focuses and links to `#main`, the mobile navigation drawer toggles reliably, and the Escape key dismisses the drawer with focus return.
- [x] The `/workspace/` route loaded the Overview view with 4 KPI cards and zero console errors.
- [x] Reloaded an existing browser demo with the former saved facility address. The settings migration replaced it with the generic sample placeholder.

## Remaining before production release

- [ ] Complete deferred visual styling updates on the separate `/workspace/` demo views if requested.
- [ ] Confirm technical and capability claims before production publication.
- [ ] Confirm the production hostname and canonical domain, then review redirects and sitemap against deployment routing.
- [ ] Add authenticated server-side APIs, role and site permissions, durable transactional storage, server-side validation, audit history, and verified operational data before any live warehouse use.
- [ ] Define production backup and recovery, monitoring, deployment, and security review.
- [ ] Run production Core Web Vitals, Lighthouse, and assistive-technology checks. The team has not performed a production deployment or screen-reader audit.

## Current limitations

The WMS remains a client-only demo backed by browser local storage at `/workspace/`. It has no authentication, authorization, backend, API, or cross-device persistence. Do not use its sample records for real inventory, customer, or supplier operations. Public pages are a redesign of captured source material and need company review before publication. `website-capture/` remains an unserved reference archive and still contains source details that the redesign omits.
