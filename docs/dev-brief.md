# SpiritHub Dev Brief

This file is the handoff from the Codex App owner lane to the Codex CLI dev lane.

## Active Dev Task

Sprint 4 (AdSense `Low value content` remediation: responsive `<SiteHeader />`, `/contact`, expanded `/despre`, SSR prose enrichment across thin pages, 21 static numerology reference pages, deepened 7 guides, and 45-URL sitemap) is **COMPLETE** (`2026-12-07`), and the `2026-12-23` edge-caching + 45-URL Search Console audit + caching/canonical/FCP fixes are **COMPLETE and LIVE** on Cloud Run revision `spirithub-web-00004-rkk` (`100%` traffic). Production `https://www.spirithub.ro` runs on Google Cloud Run (`europe-west1`) behind Cloudflare Free CDN (`proxied: true`, `strict` SSL, Smart Tiered Cache `Active`, Cloudflare Web Analytics active at `$0`). Next milestones:

1. Free Cloudflare Email Routing (`$0`) is **ACTIVE** (`2026-12-07`): `contact@spirithub.ro` forwards to verified `cfmarinescu@gmail.com` with Cloudflare MX (`route1`/`route2`/`route3.mx.cloudflare.net`), DKIM, and SPF records live. Cloudflare Bot Fight Mode is `Off` and Security Events confirmed zero Google / AdSense crawler blocks.
2. Free Cloudflare Edge Caching (`$0`, ruleset `81976b4d25034f5994604f1074a28fb5`) and **Smart Tiered Cache** (`$0`, `Active`) are live and verified on `2026-12-23`: real Romanian CWV already dropped below `1,000 ms` on mobile (`FCP P75 = 976 ms`, `LCP P75 = 712 ms`; overall RO `FCP P75 = 1,224 ms`, `LCP P75 = 724 ms`, `CLS = 0`). Commits `3c67ad2` and `2f598ac` deployed `prefetch={false}` on global/homepage `<Link>`s, `htmlLimitedBots: /.*/` for `<head>` canonicals on dynamic routes, 30-day `Cache-Control` on `public/` images/icons, removal of `animate-fade-in` on the `/` hero heading wrapper, and `scripts/status.ts` (`bun run status`) with byte cache hit rate + Romania P75 CWV, followed by a Cloudflare `Purge Everything`.
3. Search Console 45-URL audit (`2026-12-23`) confirmed `45 / 45` (`100%`) sitemap routes are `Submitted and indexed`, `http://spirithub.ro/` consolidates cleanly to `https://www.spirithub.ro/`, and `/numerologie/an-personal/*` pages are already earning clicks.
4. Hold `Request review` in AdSense (`pub-8681888147711861`) until **`2027-01-06` to `2027-01-12`** once all 3 gates clear (the `9` pre-Dec-7 routes show `lastCrawlTime >= 2026-12-07`, the `4` dynamic routes report valid `userCanonical`, and Stage 0 hygiene is live). Keep `Auto ads: Off`; activate `spirithub-result-inline` and `spirithub-content-footer` only after `Ready`.
5. **Approved Master Implementation Plan (`2026-12-23`):** Reconciled after live Romanian competitor audit (`docs/research/2026-12-23-romanian-competitor-seo-and-number-one-plan.md`) and 3-model second opinion (`docs/research/2026-12-23-number-one-ro-final-plan.md`). Active execution checklist lives at **`docs/superpowers/plans/2026-12-23-number-one-ro-implementation-plan.md`**. **Stage 0** (`PR 0A`, `PR 0B`, `PR 0C`) is **LIVE on Cloud Run revision `spirithub-web-00005-z5j`** (`2026-12-23`, commits `51342d6`, `1256c42`, `8910733`), with Cloudflare Cache Rule 1 updated for static `/mesaj-zilnic`, Purge Everything completed, and `spirithub-telemetry` Worker created with `EVENTS -> spirithub_events` binding + `www.spirithub.ro/api/e` route attached (only pasting/deploying the worker source code into Quick Edit or via `wrangler deploy` remains):
   - `PR 0A` (`51342d6`): fixed `/numerologie` FAQ `15.08.1990` math contradiction (`6`, not `33`) and `"un singur digit"` typo, fixed `[4, 3]` compatibility bug (`30%`) with exhaustive 144-pair matrix test, added `"latin-ext"` font subset to `Inter` and `Cinzel`, demoted duplicate card `<h1>`s to `<h2>` on `/bioritm/energia-zilei`, `/mesaj-zilnic`, and `/numerologie/numar-zilnic`, localized `components/ui/calendar.tsx` months to `"ro-RO"`, and added direct `ZZ.LL.AAAA` numeric typing in `components/ui/date-picker.tsx` backed by pure `lib/date-input.ts`.
   - `PR 0B` (`1256c42`): added `WebApplication` JSON-LD to all 7 calculator routes, added `image` to all 28 `Article` JSON-LD blocks, added `openGraph` and `twitter` metadata to `/ghiduri`, `/despre`, `/confidentialitate`, and `/termeni`, changed `energia-zilei-cum-sa-o-folosesti` category to `"Bioritm"` with reciprocal links to `ce-este-anul-personal-in-numerologie`, bounded `/api/og/energia-zilei/[date]` to `today ± 7 days` (`400` + `Cache-Control: no-store` outside window) and mounted `<ShareButton contentType="energia-zilei" />` without eager prefetch, removed `<script type="speculationrules">` from `app/layout.tsx`, and converted `/mesaj-zilnic` from `force-dynamic` to `force-static` (`○ (Static)`) with Bucharest client-date hydration.
   - `PR 0C` (`8910733`): added `$0` cookieless post-interaction `navigator.sendBeacon("/api/e", ...)` telemetry (`lib/telemetry-schema.ts`, `lib/telemetry.ts`, `components/shared/guide-cta-link.tsx`) wired into all 7 calculators (`calc_complete`), `ShareButton` (`share_click`), and guide CTAs (`guide_to_tool_click` via `sessionStorage`), shipped both Cloudflare Worker (`workers/telemetry/` for Analytics Engine dataset `spirithub_events`) and Next.js structured-log fallback (`app/api/e/route.ts`, `204 No Content`), and extended `scripts/status.ts` to query 7-day Analytics Engine SQL funnel counts (`4. Funnel: no_data`). Note: current `CLOUDFLARE_API_TOKEN` has `analytics_engine/sql` (`200`) and `workers/scripts` (`200`) access, while `workers/routes` returned `403`, so binding `www.spirithub.ro/api/e` to the Worker requires `Workers Routes: Edit` permission or a one-time Cloudflare Dashboard route attachment.

## Latest Handoff - 2026-12-23 (Stage 0 LIVE on `spirithub-web-00005-z5j`: PR 0A `51342d6`, PR 0B `1256c42`, PR 0C `8910733`)

- Implemented, verified locally, pushed to `origin/main`, and deployed all three Stage 0 slices to Cloud Run revision `spirithub-web-00005-z5j` (`europe-west1`, `100%` traffic) while preserving the AdSense re-review hold (`2027-01-06` to `2027-01-12`), Cloudflare Bot Fight Mode / Security rules, `Cache-Control` on `/numerologie/calea-vietii` and `/numerologie/compatibilitate`, and proven metadata on `/`, `/bioritm`, and `/numerologie/compatibilitate`.
- Cloudflare updates completed:
  - Removed ONLY `and http.request.uri.path ne "/mesaj-zilnic"` from Cache Rule 1 (`Cache static HTML and XML pages`), keeping `/api/*`, `/_next/*`, `/bioritm/critice`, `?_rsc`, and Next.js RSC/router headers excluded.
  - Ran `Purge Everything`.
  - Created Worker `spirithub-telemetry`, attached Analytics Engine binding `EVENTS -> spirithub_events`, and attached route `www.spirithub.ro/api/e` (`Fail open`).
- Post-deploy live HTTP verification (`https://www.spirithub.ro`):
  - `MISS -> HIT` edge caching confirmed on `/`, `/mesaj-zilnic`, `/bioritm`, `/bioritm/energia-zilei`, `/numerologie`, `/numerologie/calea-vietii`, `/numerologie/compatibilitate`, and `/ghiduri/energia-zilei-cum-sa-o-folosesti`; `DYNAMIC` preserved on `/bioritm/critice`.
  - `<link rel="canonical">` strictly inside `<head>` on all 9 checked routes, zero `speculationrules`.
  - `/numerologie` shows `6 + 8 + 1 = 15` (`6`) and zero `"un singur digit"`; `/bioritm` emits `WebApplication` JSON-LD; `/ghiduri/energia-zilei-cum-sa-o-folosesti` emits `Article.image` and links to `/ghiduri/ce-este-anul-personal-in-numerologie`.
  - `/api/og/energia-zilei/2020-01-01` returns HTTP `400` with `Cache-Control: no-store`; `/api/og/energia-zilei/2026-12-23?format=story` returns HTTP `200` (`image/png`, `260,038` bytes).
  - Direct Cloud Run `POST /api/e` returns HTTP `204` (`Cache-Control: no-store`).
- One remaining human step: paste `workers/telemetry/` bundled code into Cloudflare Quick Edit for `spirithub-telemetry` (blocked for the browser agent because Quick Edit uses a separate editor origin) or run `bunx wrangler login && bunx wrangler deploy` inside `workers/telemetry/` so `www.spirithub.ro/api/e` switches from the Hello World starter to `204` Analytics Engine writes.

## Latest Handoff - 2026-12-23 (Edge-Caching Review, 45-URL GSC Audit & Live Deploy `spirithub-web-00004-rkk`)

- Audited 7-day Cloudflare Zone Analytics (`18.58%` request hit rate vs `45.29%` byte hit rate), 7-day Cloudflare RUM (`3,196 ms` global P75 FCP vs `1,224 ms` RO P75 FCP / `976 ms` RO mobile P75 FCP), `1,000` Cloud Run origin logs, and all `45` sitemap URLs + apex variants via GSC URL Inspection API.
- Root causes proved:
  - `29.6%` of zone requests (`31.8%` of Cloud Run hits) were uncached Next.js viewport `?_rsc=...` prefetch bursts; `18.6%` were edge `301`s; `17.7%` were uncached `404` probes; and `public/` images returned `Cache-Control: public, max-age=0` causing Cloud Run `304` revalidations.
  - Global P75 FCP spike came from `39 / 43` (`91%`) visits to `/` being direct foreign Windows Chrome / `ChromeHeadless` hits (`570 ms` to `3,015 ms` connect time), plus `animate-fade-in` hiding the `/` hero `<h1>` at frame 1.
  - `45 / 45` sitemap URLs are `Submitted and indexed`, and `http://spirithub.ro/` redirects cleanly (`googleCanonical: https://www.spirithub.ro/`), but `4` dynamic routes (`/numerologie/calea-vietii`, `/numerologie/compatibilitate`, `/bioritm/critice`, `/mesaj-zilnic`) had `userCanonical: null` because Next.js 16 streamed `<link rel="canonical">` inside `<body>`.
- Implemented:
  - `next.config.ts`: added `htmlLimitedBots: /.*/` and `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` on `/images/:path*`, `/og-image.jpg`, `/icon-192.png`, `/icon-512.png`.
  - `components/layout/site-header.tsx`, `components/layout/legal-footer.tsx`, `app/page.tsx`: added `prefetch={false}` on links and removed `animate-fade-in` from the `/` hero heading wrapper.
  - `scripts/status.ts` + `tests/status-cli.test.ts` + `tests/edge-caching-readiness.test.ts`: added `bun run status` CLI with `zone.cacheByteHitRatePct` and `webAnalytics.romaniaP75`, plus regression tests.
- Deployed commits `3c67ad2` and `2f598ac` to Cloud Run revision `spirithub-web-00004-rkk` (`europe-west1`, `100%` traffic), enabled `$0` Cloudflare Smart Tiered Cache (`Active`), ran `Purge Everything`, and verified live `MISS -> HIT`, `<head>` canonicals on all `4` dynamic routes, `30d` `Cache-Control` on `public/` images/icons, and `animate-fade-in` removal on `/`.

## Latest Handoff - 2026-12-07 (Sprint 4 COMPLETE: AdSense Content Depth, Navigation, Trust Pages & Reference Library)

- Root cause audit of `2026-11-28` AdSense rejection (`Needs attention` / `Low value content`, `Policy center: No current issues`) identified client-only SSR skeletons (66 words on `/`, 62 on `/bioritm/energia-zilei`, 80 on `/mesaj-zilnic`), small site footprint (23 URLs, 7 short 413 to 646 word guides), missing global header navigation, and 404 `/contact` with zero MX records on `contact@spirithub.ro`. Also caught and confirmed resolved the `2026-11-26` GCP billing card alert.
- Implemented:
  - Responsive sticky `<SiteHeader />` (`components/layout/site-header.tsx` + `app/globals.css`) following `modern-web-guidance` `navbar` (single `<nav>` landmark, native `popover="auto"` + `ResizeObserver` `is-wide` fit check, `aria-current="page"` non-color indicator, `forced-colors` support, guarded fallback) mounted in `app/layout.tsx`, plus expanded `components/layout/legal-footer.tsx`.
  - New static `/contact` (`app/contact/page.tsx`) and expanded `/despre` (`app/despre/page.tsx`, 445 SSR words).
  - Server-rendered prose enrichment across `/`, `/bioritm/energia-zilei`, `/bioritm/critice`, `/mesaj-zilnic`, `/numerologie/numar-zilnic`, `/numerologie/nume-destin`, and `/numerologie/compatibilitate` (preserving proven `/` and `/bioritm` metadata and H1 ownership).
  - Typed numerology reference registry `data/numerology-reference.ts` and 21 new static reference pages: `/numerologie/calea-vietii/[numar]` (12 pages, 674 to 797 SSR words) and `/numerologie/an-personal/[numar]` (9 pages, 720 to 840 SSR words), cross-linked from both calculators with mathematically verified worked examples.
  - Deepened all 7 guides in `data/guides.ts` to 936 to 1,019 SSR words each (`updatedAt: "2026-12-07"`), expanded `app/sitemap.ts` to 45 URLs, and added `tests/adsense-readiness.test.ts` (`50 pass, 0 fail`).
- Verification: `bun test` (`50 pass`), `bun run typecheck`, `bun run lint`, `bun run build`, `CLOUD_RUN_BUILD=true bun run build` (`52` routes), 45-URL local SSR audit (0 failures), and desktop (`1280x800`) + mobile (`390x844`) browser QA all passed.

## Previous Handoff - 2026-11-19 (Sprint 3 COMPLETE: /numerologie/an-personal, Guide, Privacy & Slot Readiness)

- Shipped commit `d37a0f3`:
  - Domain & content: `lib/personal-year.ts`, `data/interpretations/personal-year.json` (`1..9` grounded Romanian interpretations), and `'personal-year'` wiring in `lib/interpretations.ts`.
  - Calculator & guide: `/numerologie/an-personal` (`app/numerologie/an-personal/page.tsx` + `client.tsx`) with accessible radio-group year picker (`2026`, `2027`, `2028`, `Alt an`), step-by-step calculation breakdown, interactive 9-year timeline, `?date=` prefill cross-links, plus guide `ce-este-anul-personal-in-numerologie` in `data/guides.ts`, updated `app/numerologie/page.tsx`, `app/numerologie/calea-vietii/client.tsx`, `app/despre/page.tsx`, and `app/sitemap.ts`.
  - AdSense & Cloud Run readiness: updated `app/confidentialitate/page.tsx` (`19 noiembrie 2026`, Google Cloud Run, Cloudflare CDN, cookieless Cloudflare Web Analytics, Google AdSense EEA/GDPR consent), mounted `<AdSlot slotId={adSlots.contentFooter} />` on `app/ghiduri/[slug]/page.tsx`, and added `NEXT_PUBLIC_ADSENSE_SLOT_*` build args to `Dockerfile`.
  - Tests: added `tests/personal-year.test.ts` and updated `tests/content-quality.test.ts` and `tests/biorhythm-guides-indexing.test.ts` (`42 pass, 0 fail`).
- Verification: `bun test` (`42 pass`), `bun run typecheck`, `bun run lint`, `bun run build`, and `CLOUD_RUN_BUILD=true bun run build` (`30` static routes) all exited `0`.
- Deployed Cloud Run revision `spirithub-web-00002-p5p` (`europe-west1`, `100%` traffic) and verified live HTTP `200` (`server: cloudflare`, `Cache-Control: s-maxage=31536000`) on `/`, `/numerologie/an-personal`, `/numerologie/an-personal?date=1990-07-14&year=2027`, `/ghiduri/ce-este-anul-personal-in-numerologie`, `/confidentialitate` (`Cloudflare Web Analytics` present, `Vercel Analytics` absent), `/numerologie`, `/sitemap.xml`, `/api/health`, `/ads.txt`, and Cloudflare Web Analytics beacon injection on browser HTML requests (`token: 7ee095a5f5fa4ea3b476d68fbecc7529`).

## Latest Handoff - 2026-11-19 (Sprint 2 Part 3 COMPLETE: Cloud Run + Cloudflare Proxy Live)

- Created `$0` Cloud Run custom domain mappings for `www.spirithub.ro` and `spirithub.ro` -> `spirithub-web` (`europe-west1`).
- Updated Cloudflare DNS (`zone b13d899fa0d5a42855fcdfee97998d6c`, rollback values `A 216.198.79.1` and `CNAME 07cdae1f44a2a3e7.vercel-dns-017.com`): `www.spirithub.ro -> ghs.googlehosted.com`, `spirithub.ro -> 216.239.{32,34,36,38}.21` (`A`) and `2001:4860:4802:{32,34,36,38}::15` (`AAAA`), keeping Google verification TXT and `_vercel` TXTs intact.
- Created Cloudflare `http_request_dynamic_redirect` ruleset `f2946c6556c8477abe9f67cdde4d7fac` (rule `3d599cc05966454c8a36c9b7d0beb814`) to `301` redirect `spirithub.ro` -> `https://www.spirithub.ro` preserving path and query string.
- Verified Cloud Run TLS certs live across Google edge POPs, then enabled Cloudflare proxy (`proxied: true`, `ttl: 1`) under `strict` SSL.
- Verified all 7 production checks cleanly (`server: cloudflare`, no `x-vercel-id`, no `_vercel/insights`): `/` (`200`, `34296` bytes), `/bioritm/compatibilitate` (`200`), `/ads.txt` (`200`, `pub-8681888147711861`), `/api/health` (`200`), `/api/og/calea-vietii/3` (`200`, `image/png`, `177830` bytes), apex `https://spirithub.ro/` (`301` -> `https://www.spirithub.ro/`), and `https://spirithub.ro/bioritm?test=1` (`301` -> `https://www.spirithub.ro/bioritm?test=1`).

## Latest Handoff - 2026-11-19 (Sprint 2 Part 2: Cloud Run Live on `.run.app`)

- Repurposed existing project `gen-lang-client-0488321484` as `SpiritHub` (fresh project creation hit the 9-project account quota, and GCP retains deleted projects against quota for 30 days) and deleted 7 unused old projects (`gen-lang-client-0260820914`, `newsletter-476708`, `vorbe-vechi`, `multiversxpert`, `ai-chronicle`, `gen-lang-client-0213823510`, `acm-romania`) while leaving `perceptive-plexus-w6m9v` untouched.
- Linked `My Billing Account` (`01637F-04BA52-076921`), enabled `run`, `cloudbuild`, `artifactregistry`, and `billingbudgets` APIs, and created `$5` monthly gross-spend budget alert `0b3b87d6-f564-44c6-a090-e87c466ed992` (`50%` / `100%`, `exclude-all-credits`).
- Checked `developers.google.com/program/my-benefits` and Cloud Billing Credits on `2026-11-19`: `$370.00 USD` (`100%` available across `$300.00` GCP Free Credit + `7 × $10.00` Google Developer Program monthly grants); no unclaimed November credit is present yet (next `$10` expected around `2026-11-27`).
- Added `.gcloudignore` and deployed `spirithub-web` (`revision spirithub-web-00001-ng9`) to Cloud Run `europe-west1` (`port 8080`, `cpu=1`, `memory=512Mi`, `min=0`, `max=2`, `--allow-unauthenticated`).
- Activated Artifact Registry cleanup policy on `cloud-run-source-deploy` (`keepCount=2`, delete `olderThan=1d`, `--no-dry-run`).
- Verified live HTTP `200` on `https://spirithub-web-ag2sqjyu4q-ew.a.run.app` across `/` (`34424` bytes, `hasVercel=False`), `/bioritm/compatibilitate` (`59281` bytes), `/ads.txt` (`pub-8681888147711861`), `/api/health`, and `/api/og/calea-vietii/3` (`image/png`, `177207` bytes). Production DNS still points to Vercel until Domain Mapping + Cloudflare cutover.

## Latest Handoff - 2026-11-19 (Sprint 2 Part 1: Cloud Run Readiness)

- Prepared Cloud Run standalone deployment without changing Vercel's default build path:
  - `next.config.ts`: gated `output: "standalone"` behind `CLOUD_RUN_BUILD === "true"` and prioritized `K_REVISION` for `NEXT_PUBLIC_ASSET_VERSION`.
  - `app/layout.tsx`: gated Vercel `<Analytics />` and `<SpeedInsights />` behind `Boolean(process.env.VERCEL)` so Cloud Run skips `/_vercel/*` requests.
  - Removed `export const runtime = "edge";` from all 6 OG image routes under `app/api/og/*` so they run natively on Node.js.
  - Added multi-stage `Dockerfile` (`oven/bun:1-slim` builder + `node:22-slim` non-root runner on port `8080`), `.dockerignore`, and `tests/cloud-run-readiness.test.ts`.
- Verified `bun test` (`34 pass, 0 fail`), `bun run typecheck`, `bun run lint`, both standalone (`CLOUD_RUN_BUILD=true`) and default `bun run build`, and local HTTP `200` responses from `.next/standalone/server.js` across `/`, `/bioritm/compatibilitate`, `/ads.txt`, `/api/health`, and `/api/og/calea-vietii/3`.
- Search Console live check: `/bioritm/compatibilitate` is not yet indexed (`URL is not on Google`, `N/A`); clicking Request Indexing triggered a Google bot-verification challenge so automated submission stopped cleanly for human completion.

## Latest Handoff - 2026-11-19

- Completed full owner audit across Gmail, Cloudflare (`spirithub.ro` DNS-only on Free plan), ROTLD (`2028-01-07` 2-year registration), Google Cloud Billing (`$370.00` credits on `01637F-04BA52-076921`, `$300` expiring `2027-01-08`), Search Console (`242` clicks / `6,575` impressions in 3 months), and AdSense (`Individual` Payments setup completed, deactivation warning cleared, `Auto ads` `Off`).
- Built `/bioritm/compatibilitate` (`lib/biorhythm-compatibility.ts`, `app/bioritm/compatibilitate/page.tsx` + `client.tsx`, `.compat-progress` CSS in `app/globals.css`) targeting the `281`-impression biorhythm compatibility query cluster.
- Fixed internal linking root cause on `app/page.tsx` (`guides` instead of `guides.slice(0, 3)`) and added server-rendered links outside `<Suspense>` on `/bioritm`, `/bioritm/critice`, `/bioritm/energia-zilei`, and `/numerologie/compatibilitate`; deepened `zile-critice-in-bioritm` and `energia-zilei-cum-sa-o-folosesti` in `data/guides.ts` and updated `app/sitemap.ts`.
- Executed strict Romanian `/unslop` pass across `biorhythm.json`, `life-path.json` (fixed `"Cifra Destinului"` subtitle bug), `compatibility.json`, `energy.json`, `destiny.json`, `app/despre/page.tsx`, and 10 calculator/card UI files; removed the `"statistic mai mare"` medical claim in `biorhythm.json`.
- Added `tests/biorhythm-compatibility.test.ts`, `tests/biorhythm-guides-indexing.test.ts`, and `tests/content-quality.test.ts`.
- Verified with `bun test`, `bun run typecheck`, `bun run lint`, and `bun run build`, committed on `main`, and pushed to `origin/main`.

## Latest Handoff - 2026-07-20

- Strengthened the existing `Cum se calculează numărul destinului?` guide without changing the
  calculator's metadata, inputs, URL behavior, or result logic.
- Documented the exact letter mapping implemented in `config/numerology.ts`, Romanian diacritics, a
  complete `Ion Popescu` example, master-number reduction, and the symbolic/non-scientific boundary.
- Added a contextual calculator-to-guide card and reciprocal internal linking to the life-path and
  compatibility explanations.
- Added `tests/destiny-guide.test.ts` to protect the methodology and internal-link contract.
- Verification passed: `bun test` (13 tests), `bun run typecheck`, `bun run lint`, and
  `bun run build`. Generated HTML contains the guide methodology and calculator-to-guide link while
  preserving the calculator title, description, canonical, and result behavior.
- Product/evidence commit `68e8c5b5f05fbdddecb4120695d4f56f7e9e2117` was pushed to `main`.
  Vercel deployment `dpl_7UoBEYmYjrJ8ppXgHUtNvYxQBsin` reached `READY`; both changed production
  paths returned `200` with the expected link, example, and interpretation boundary.

## Latest Handoff - 2026-07-13

- Implemented the approved architecture deepening review across biorhythm, daily content/date
  handling, numerology results, and OG image generation.
- Added deep domain seams in `lib/biorhythm-report.ts`, `lib/bucharest-calendar.ts`,
  `lib/daily-content.ts`, `lib/numerology-results.ts`, and `lib/og-composition.ts` plus the
  `components/og` frame and content adapters.
- Migrated biorhythm routes and presentation modules, daily pages/providers, numerology calculator
  clients, and all six OG routes to those seams without changing SEO copy or route ownership.
- Added public-interface tests in `tests/architecture-seams.test.ts`.
- Verification passed: `bun test`, `bun run typecheck`, `bun run lint`, and `bun run build`.

The owner explicitly overrode the prior `/bioritm` no-edit window after supplying fresh manual SERP
screenshots. The biorhythm page-ownership experiment is complete in the owner lane: the
homepage no longer targets biorhythm calculator intent, while `/bioritm` owns the exact search phrase
and the seven-day graph benefit. Do not make another overlapping homepage or `/bioritm` SEO-copy edit
before 2026-07-27 unless a production defect appears. The next non-overlapping candidate remains
`/numerologie/nume-destin` or a local-only repeat-use improvement.

## Current Context

- The site is live at `https://www.spirithub.ro`.
- GitHub `main` is the source of truth.
- Vercel builds on app-affecting pushes; documentation-only commits are skipped by the repo-level
  Vercel `ignoreCommand`.
- Current business priority: indexing, SEO trust, and traffic growth before paid features.
- Current external blocker: follow-up Search Console export after Google has time to recrawl, plus
  the AdSense review result.
- AdSense owner-call status on 2026-06-11: site ownership is verified and the site review has been requested.
- Publisher/client id: `ca-pub-8681888147711861`.
- Code changed so the root layout AdSense script can render in production without requiring `NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT`.

## Latest Owner Decision - 2026-06-11

- `docs/inbox` contains the Vercel Analytics CSV exports already summarized in
  `docs/vercel-analytics-review-2026-06-11.md`; no newer unreviewed manual input was found.
- Production remains healthy: direct production HTML checks confirmed the public
  `/numerologie/compatibilitate` page has the updated calculator-focused copy, FAQ schema, metadata,
  and AdSense ownership script.
- Latest Vercel production deployment is `READY` on `main`, commit
  `7f7a11fb4a241d8ed00c42d40385df04052f869a` (`Skip Vercel builds for docs-only changes`).
- Vercel runtime log query returned no production warnings/errors/fatal logs for the last hour.
- No unresolved Vercel Toolbar threads were found.
- Browser-based visual QA is still blocked in the Windows Codex App by the known
  `CreateProcessAsUserW failed: 5` issue, so the user's manual content/UI audit remains useful.
- The compatibility CTR/page-quality task is complete.
- Sitemap follow-up: user provided Search Console evidence that `https://www.spirithub.ro/sitemap.xml`
  has status `Success`, was last read on 2026-06-10, and has 10 discovered pages.
- Vercel Analytics baseline was added in `docs/vercel-analytics-review-2026-06-11.md`: the stronger
  30-day export shows 85 visitors, 345 total page views/events, homepage and `/bioritm` leading,
  daily/numerology tools active, Romania dominant, and Google already meaningful as a referrer.
- Next owner action: wait for the Google AdSense review result and capture a screenshot of approval,
  rejection, or policy issues in `docs/inbox` as a dated `adsense-status` file.
- Manual QA action: user should double check the live UI/content on the homepage, `/bioritm`,
  `/numerologie/compatibilitate`, `/ghiduri`, and one guide page, especially on mobile.
- Next SEO decision point: review Search Console again between 2026-06-18 and 2026-06-25, after
  Google has time to recrawl the updated compatibility page.

## Default Dev Checks

Run when practical before commit/push:

```bash
bun run typecheck
bun run lint
bun run build
```

## Handoff Notes

When a dev task is completed, update this section with:

- what changed,
- checks run,
- commit hash if pushed,
- blockers or follow-up recommendations.

## Latest Handoff - 2026-06-11

- Updated `/numerologie/compatibilitate` metadata to target `compatibilitate numerologica calculator`
  with a calculator-focused title, meta description, OpenGraph metadata, Twitter metadata, and
  canonical URL.
- Updated visible Romanian copy so the H1, intro, and supporting section clearly describe the
  compatibility calculator, required inputs, score, and interpretation.
- Adjusted the compatibility FAQ and FAQ schema to match visible answers about how the calculator
  works, why names and birth dates are needed, and how to read the result.
- Kept the calculator flow prominent; no paid products, accounts, newsletter, or broad redesign
  were added.
- Checks passed: `bun run typecheck`, `bun run lint`, `bun run build`.
- Note: the first sandboxed `bun run build` failed because `next/font` could not fetch Google Fonts;
  rerunning the same build with network access passed.
- Implementation commit: `d2df048c8d2e3ded9560e4e9205bc327bd3c9234`.
- Follow-up: monitor Search Console after Google recrawls `/numerologie/compatibilitate`.

## Previous Handoff - 2026-06-11

- Changed `config/monetization.ts` to default to `ca-pub-8681888147711861`.
- Changed `components/monetization/adsense-script.tsx` and `app/layout.tsx` so the AdSense snippet is emitted inside the root layout `<head>`, matching Google's ownership verification instruction.
- Ad slot ids remain disabled until Google approves the site and slot ids are available.
- Checks passed: `bun run typecheck`, `bun run lint`, `bun run build`.
- Build output confirmed the AdSense script appears in generated `<head>` HTML with `ca-pub-8681888147711861`.
- Owner next step: wait for Google AdSense review result; user should provide a screenshot if AdSense approves or reports an issue.
