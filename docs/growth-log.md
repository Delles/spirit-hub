# SpiritHub Growth Log

Use this file for dated decisions that affect traffic, SEO, retention, or revenue.

## Entry Template

```md
## YYYY-MM-DD - Decision title

- Evidence:
- Decision:
- Change made:
- Expected result:
- Review date:
- Outcome:
```

## 2026-06-11 - Establish biorhythm as first SEO wedge

- Evidence: Search Console exports showed biorhythm-related demand and existing impressions.
- Decision: Improve `/bioritm` and related content before spreading effort across unrelated topics.
- Change made: Added guide content, improved SEO copy, and strengthened calculator-oriented paths.
- Expected result: Better click-through rate and more qualified organic traffic to the biorhythm tool.
- Review date: After Search Console has 7 to 14 days of post-sitemap data.
- Outcome: Pending.

## 2026-06-11 - Queue compatibility page CTR improvement

- Evidence: Search Console review showed `/numerologie/compatibilitate` with 40 impressions, average
  position 8.12, and 0 clicks. Sitemap evidence now shows `Success` with 10 discovered pages.
- Decision: Send the next dev task to the engineering lane for `/numerologie/compatibilitate` SEO
  and page-clarity improvements before running a broad subjective site audit.
- Change made: Dev lane updated compatibility metadata, visible calculator-focused copy, and matching
  FAQ/schema copy. Commits: `d2df048c8d2e3ded9560e4e9205bc327bd3c9234` and
  `5d152d358875df79fd9c78f39887f3c915173c71`.
- Expected result: Better query match for `compatibilitate numerologica calculator` and improved
  click-through once Google recrawls.
- Review date: 2026-06-18 to 2026-06-25.
- Outcome: Deployed to production. Vercel deployment for `5d152d358875df79fd9c78f39887f3c915173c71`
  was `READY`; `/numerologie/compatibilitate` returned `200`; no production warnings/errors appeared
  in the runtime log query.

## 2026-06-29 - Tighten biorhythm calculator search snippet

- Evidence: The 2026-06-21 to 2026-06-27 Search Console export showed `/bioritm` at 166 impressions,
  4 clicks, 2.41% CTR, and average position 7.95. `bioritm calcul` had 125 impressions and no clicks;
  `calculator bioritm` had 37 impressions and no clicks. Owner SERP screenshots also showed
  SpiritHub below several calculator competitors.
- Decision: Test a shorter exact-intent title and an action-led description on `/bioritm` only.
  Keep the existing H1, introductory calculator copy, and calculator behavior unchanged.
- Change made: Shortened the title to `Calculator Bioritm Online Gratuit | SpiritHub.ro` and rewrote
  the description around entering a birth date and receiving the three cycles plus critical days.
- Expected result: A clearer, less truncation-prone snippet and higher CTR for biorhythm calculator
  queries without changing ranking-page behavior.
- Review date: 2026-07-13, using a fresh seven-day Search Console query/page export and owner SERP
  screenshots for the same biorhythm queries.
- Outcome: Deployed from commit `051319e3124c1d1ea0294186aef2a0a65395d9d0`; Vercel deployment
  `dpl_CPxyCegGdww38xgT4C2Kx8vmT1co` reached `READY`, and production `/bioritm` returned `200` with
  the expected title and description. Google recrawl and CTR measurement are pending.

## 2026-06-29 - Build compatibility topic authority

- Evidence: `/numerologie/compatibilitate` earned 5 clicks from 83 impressions at 6.02% CTR in the
  latest seven-day Search Console export, so its snippet already matches intent. Owner SERP evidence
  showed the result ranking near the bottom of the visible results, making authority and supporting
  content the larger constraint.
- Decision: Preserve the calculator metadata and strengthen the surrounding compatibility topic
  cluster with transparent methodology and reciprocal internal links.
- Change made: Expanded the compatibility guide to explain its required inputs and the exact scoring
  method, added practical interpretation guidance, linked the guide with the calea vieții and numărul
  destinului guides, and added a contextual guide link below the compatibility calculator.
- Expected result: Stronger topical relevance and crawl paths for the compatibility calculator,
  plus clearer trust signals for users who want to understand the percentage before or after use.
- Review date: 2026-07-13, using Search Console page/query data for compatibility terms and guide
  impressions.
- Outcome: Deployed from commit `79917dd4cb3470660351d9d26b8965585a1a299a`; Vercel deployment
  `dpl_GB7KFPSC8K9h9Z6vWmUYJWn45feb` reached `READY`. The calculator and guide both returned `200`;
  production preserves the calculator title and exposes the new guide link and scoring method.

## 2026-07-06 - Strengthen the numerology calculator hub

- Evidence: The 2026-06-28 to 2026-07-04 Search Console export showed 18 clicks from 712
  impressions, up from 12 clicks and 637 impressions in the prior seven days. `/numerologie`
  appeared 19 times at average position 9.63 but earned no clicks. Generic queries including
  `numerologie calculator online` and `numerologie gratis` also appeared on page one without a
  click. The larger `/bioritm` and compatibility experiments remain inside their measurement window
  through 2026-07-13.
- Decision: Improve only the generic `/numerologie` hub so the active landing-page experiments stay
  isolated.
- Change made: Aligned the title, description, H1, Open Graph, and Twitter metadata with the page's
  four free calculators; added input-based tool-selection guidance, an explicit interpretation
  boundary, and direct links to the three matching methodology guides.
- Expected result: Better generic numerology CTR, stronger crawl paths between the hub, calculators,
  and guides, and clearer trust signals before visitors choose a tool.
- Review date: 2026-07-20, using page/query data for `/numerologie` and generic numerology terms.
- Outcome: Deployed from commit `490604335bb1370538e72471c966306ce1c22d85`; Vercel deployment
  `dpl_3j1UD646nDArXHBSVcUzPBkUCJx5` reached `READY`. Production `/numerologie` returned `200` with
  the expected title, description, trust copy, and methodology-guide links.

## 2026-07-13 - Strengthen biorhythm topic authority

- Evidence: The latest seven-day Search Console export fell to 14 clicks from 740 impressions
  (1.89% CTR), compared with 18 clicks from 712 impressions (2.53% CTR) in the prior period.
  `/bioritm` fell from 7 to 3 clicks, from 1.85% to 0.92% CTR, and from average position 7.60 to
  8.55. Core queries still rank within click range: `calcul bioritm` had 166 impressions at position
  8.78, `bioritm calcul` 145 at 8.08, and `bioritm online` 86 at 6.10. In contrast,
  `/numerologie/compatibilitate` improved from 2 to 4 clicks and from 2.04% to 4.88% CTR after its
  topic-authority iteration. Fresh Vercel Analytics also shows `/bioritm` leading usage with 17
  visitors and 19 views.
- Decision: Preserve the exact-intent `/bioritm` metadata and calculator behavior. Reuse the
  compatibility pattern by strengthening biorhythm methodology content and reciprocal internal
  links instead of guessing at another snippet without a fresh owner SERP screenshot.
- Change made: Expanded `Ce este bioritmul?` with the implemented sine-cycle formula, percentage
  meaning, calculator workflow, and interpretation boundary. Added contextual links among the main
  biorhythm guide, critical-days guide, daily-energy guide, and calculator.
- Expected result: Better topical relevance and crawl paths for the biorhythm cluster, followed by
  improved average position and more clicks from the existing high-impression calculator queries.
- Review date: 2026-07-27. Do not change the biorhythm guides or `/bioritm` SEO copy before then
  unless a production defect appears.
- Outcome: Shipped in commit `5e2bc9be0e44f7f43bd2d81006796e06469ba073`. Typecheck, lint,
  and production build passed; Vercel deployment `dpl_HFfCCewh8JJuwDm3Tpq6Bo3hgftA` reached `READY`.
  The production methodology guide returned `200` with the new formula, trust boundary, and links.

## 2026-07-13 - Make `/bioritm` own calculator intent

- Evidence: Fresh owner SERP screenshots showed the homepage ranking for `calcul bioritm` with its
  generic `SpiritHub.ro - Numerologie și Ghidaj Zilnic` result, while the correct `/bioritm` URL
  appeared for `bioritm calcul`. Search Console showed 166 impressions and 0.60% CTR for
  `calcul bioritm`, plus 145 impressions and 0.69% CTR for `bioritm calcul`; `/bioritm` had 327
  impressions at 0.92% CTR overall. This makes page ownership and result differentiation the
  immediate bottleneck, not lack of demand.
- Decision: Keep the SpiritHub brand and make `/bioritm` the single exact-intent calculator owner.
  The owner explicitly approved an immediate test, overriding the earlier no-edit window.
- Change made: Removed biorhythm calculator targeting from the root fallback metadata and the
  homepage's dedicated exact-match SEO paragraph. Repositioned `/bioritm` around a personal
  biorhythm calculation with a physical, emotional, and intellectual graph for today and the next
  seven days, aligned across title, description, social metadata, H1, and introduction.
- Expected result: Google should consolidate the two core calculator queries on `/bioritm`, while
  its more specific result earns more clicks at the current page-one positions.
- Review date: 2026-07-27. In a query-filtered Pages export, `/bioritm` should receive the majority
  of impressions for both `calcul bioritm` and `bioritm calcul`. Avoid overlapping edits to the
  homepage and `/bioritm` until then.
- Outcome: Shipped in commit `36f541a662affe125c9eeb764c5a6ddc7636ed99`. Typecheck, lint,
  and production build passed. Vercel deployment `dpl_AbCcjkZAdcBvjysr1qnLDgFSCFBN` reached
  `READY`; production `/` and `/bioritm` returned `200` with the expected distinct metadata.

## 2026-07-20 - Deepen numărul destinului topic authority

- Evidence: Fresh owner SERP screenshots now show `/bioritm`, rather than the homepage, for both
  `calcul bioritm` and `bioritm calcul`, at roughly the fifth and sixth organic results. This is the
  first direct evidence that the 2026-07-13 page-ownership change is working, but the page remains
  inside its no-overlap window through 2026-07-27. A read-only Excel audit of the fresh Search
  Console workbook shows the Chart total improving from 13 clicks / 734 impressions / 1.77% CTR to
  19 / 706 / 2.69%. `/bioritm` improved from 3 / 327 / 0.92% / position 8.55 to 5 / 450 / 1.11% /
  6.57. `calcul bioritm` improved from 1 / 166 / 0.60% / 8.78 to 2 / 187 / 1.07% / 6.25, while
  `bioritm calcul` improved in position from 8.08 to 6.35 but remained weak at 1 click / 181
  impressions / 0.55% CTR. `/numerologie/nume-destin` held 18 impressions, improved slightly from
  position 16.56 to 15.39, but fell from 1 click to 0. This confirms it as the clearest isolated
  zero-click calculator surface outside the active biorhythm experiment. Fresh Vercel Analytics
  also shows `/bioritm` at 15 visitors / 26 views versus 17 / 19, while the destiny calculator moved
  from 1 / 1 to 2 / 3 and its guide recorded 1 / 2. Search Console's Chart and Pages sheets do not
  reconcile exactly (the current Pages rows sum to 20 clicks / 721 impressions), so site totals use
  Chart and individual URL decisions use the corresponding Pages rows.
- Decision: Preserve the homepage and `/bioritm` experiment until 2026-07-27. Use the small but real
  destiny-number calculator/guide activity to strengthen that non-overlapping topic cluster without
  rewriting calculator metadata or behavior.
- Change made: Expanded the destiny-number guide with the exact 1–9 letter mapping used in code,
  Romanian-diacritic handling, an `Ion Popescu` worked example, master-number reduction, and a clear
  symbolic/non-scientific boundary. Added a contextual link from the calculator to the methodology
  guide and a reciprocal guide link to the life-path explanation.
- Expected result: Stronger topical relevance and trust for the destiny-number cluster, clearer
  crawl paths between calculator and guide, and more qualified transitions from explanation to tool.
- Review date: 2026-08-03. Do not make another overlapping destiny-number guide or calculator-copy
  edit before then unless a production defect appears.
- Outcome: Shipped in commit `68e8c5b5f05fbdddecb4120695d4f56f7e9e2117`. `bun test` (13
  tests), `bun run typecheck`, `bun run lint`, and `bun run build` passed. Vercel deployment
  `dpl_7UoBEYmYjrJ8ppXgHUtNvYxQBsin` reached `READY`; both changed production paths returned `200`,
  the calculator exposed the guide link, and the guide exposed the worked example and interpretation
  boundary.

## 2026-11-19 - Owner audit, /bioritm/compatibilitate launch, indexing fix, and Romanian /unslop

- Evidence:
  - Live Search Console (`sc-domain:spirithub.ro`, 3 months): `242` clicks, `6,575` impressions, `3.7%` CTR, `9.1` avg position; sitemap `Success` (`20` URLs, last read `2026-11-16`); `120` clicks in last 28 days (`2026-11-18` milestone email).
  - Unserved query cluster: `compatibilitate bioritm` (`145` imp, pos `15.3`), `bioritm compatibilitate` (`93` imp, pos `9.4`), `calcul bioritm compatibilitate` (`43` imp, pos `8.9`) = `281` impressions, `7` clicks with no dedicated route.
  - Indexing (`2026-11-16`): `17` Indexed, `6` Not indexed (`2` healthy apex redirects + `4` `Crawled - currently not indexed`: favicon query URL and all three biorhythm guides `ce-este-bioritmul`, `zile-critice-in-bioritm`, `energia-zilei-cum-sa-o-folosesti`, unrecrawled since `2026-07-06`). Root cause: `app/page.tsx` rendered `guides.slice(0, 3)` (only numerology guides) and biorhythm pages lacked server-rendered links outside `<Suspense>`.
  - AdSense (`pub-8681888147711861`): Gmail revealed the site waited unreviewed since `2026-06-12` due to missing payments info (`2026-11-08` 30-day deactivation notice). Owner completed Payments on `2026-11-19`; deactivation banner cleared, status `Getting ready`, `Auto ads` `Off`, manual ad units unlocked (`0` created).
  - Infrastructure & legal: Cloudflare manages DNS-only (`strict` SSL, `0` Workers/Pages); Vercel Hobby serves production (`fra1`), which prohibits commercial ads/checkouts under ToS. Owner has no PFA/SRL (`persoană fizică`), and `My Billing Account` (`01637F-04BA52-076921`) holds `$370.00` untouched GCP credits (`$300` Free Credit expiring `2027-01-08` + `$70` monthly Google Developer Program grants).
- Decision:
  - Keep `spirithub.ro` Romanian utility focus and preserve proven metadata/H1s on `/`, `/bioritm`, and `/numerologie/compatibilitate`.
  - Keep `Auto ads` OFF in AdSense; plan 2 manual Responsive Display units (`result-inline` and `content-footer`) activated ONLY after Google approval AND Sprint 2 migration off Vercel Hobby to Cloud Run (`europe-west1`) + Cloudflare CDN.
  - Defer direct recurring digital-report sales until traffic supports a PFA/SRL; prioritize traffic growth, AdSense (`Individual`), and 2Performant (`Persoană Fizică`) Romanian affiliate placements.
  - Ship `/bioritm/compatibilitate`, expose all 6 guides on `/`, add server-rendered guide links across biorhythm routes, deepen the unindexed biorhythm guides, fix sitemap `lastModified` honesty, and clean broken grammar/medical claims/AI filler across all interpretation datasets and UI copy.
- Change made:
  - Added deterministic domain module `lib/biorhythm-compatibility.ts` and static route `/bioritm/compatibilitate` (`app/bioritm/compatibilitate/page.tsx` + `client.tsx`) plus `.compat-progress` CSS in `app/globals.css`.
  - Updated `app/page.tsx` (`guides` instead of `guides.slice(0, 3)`), `app/bioritm/page.tsx`, `app/bioritm/critice/page.tsx`, `app/bioritm/energia-zilei/page.tsx`, `app/numerologie/compatibilitate/page.tsx`, `data/guides.ts`, and `app/sitemap.ts`.
  - Cleaned Romanian prose, fixed `life-path.json` `"Cifra Destinului"` subtitle mismatch, removed the `"statistic mai mare"` medical claim in `biorhythm.json`, and stripped `✨`/`🌌` slop across 5 JSON files and 11 TSX files, backed by 3 new test suites (`tests/biorhythm-compatibility.test.ts`, `tests/biorhythm-guides-indexing.test.ts`, `tests/content-quality.test.ts`).
- Expected result: Capture the `281`-impression biorhythm compatibility cluster, get all 3 biorhythm guides indexed on next Google crawl, and improve AdSense review trust/quality.
- Review date: 2026-12-03 (after Cloud Run migration and Search Console re-indexing).
- Outcome: Verified locally (`bun test`, `bun run typecheck`, `bun run lint`, `bun run build`) and pushed to `main` on 2026-11-19.

## 2026-11-19 - Deploy SpiritHub backend to Google Cloud Run (europe-west1)

- Evidence:
  - Creating `spirithub-ro` hit the 9-project quota limit (`0` projects in `DELETE_REQUESTED`), and deleted projects still count toward quota for 30 days.
  - Cloud Billing Credits audit (`01637F-04BA52-076921`) confirmed `$370.00 USD` (`100%` remaining across `$300.00` GCP Free Credit expiring `2027-01-08` and `7 × $10.00` monthly Google Developer Program AI Pro credits expiring `2027-01-27` to `2027-10-27`); no unclaimed November credit is present yet on `developers.google.com/program/my-benefits` (next expected ~`2026-11-27`).
- Decision:
  - Repurpose unused project `gen-lang-client-0488321484` as `SpiritHub` so Cloud Run launches immediately with `$0` out-of-pocket cost, clean up the 7 unused old projects (keeping `perceptive-plexus-w6m9v` untouched), and verify `.run.app` thoroughly before modifying production Cloudflare DNS.
- Change made:
  - Renamed `gen-lang-client-0488321484` to `SpiritHub`, linked `01637F-04BA52-076921`, enabled Cloud Run / Cloud Build / Artifact Registry / Billing Budgets APIs, and created `$5` monthly gross-spend budget alert `0b3b87d6-f564-44c6-a090-e87c466ed992`.
  - Deleted 7 old projects (`gen-lang-client-0260820914`, `newsletter-476708`, `vorbe-vechi`, `multiversxpert`, `ai-chronicle`, `gen-lang-client-0213823510`, `acm-romania`).
  - Added `.gcloudignore`, deployed `spirithub-web` (`revision spirithub-web-00001-ng9`) in `europe-west1` (`cpu=1`, `memory=512Mi`, `min=0`, `max=2`), and enabled live Artifact Registry cleanup (`keepCount=2`, `olderThan=1d`, dry-run disabled).
- Expected result: Run SpiritHub on commercial-friendly serverless infrastructure inside Cloud Run Always Free + GCP/Developer Program credits, ready for AdSense activation after domain mapping.
- Review date: 2026-11-26 (after custom domain mapping + Cloudflare cutover and Search Console recrawl).
- Outcome: Live service verified HTTP `200` on `https://spirithub-web-ag2sqjyu4q-ew.a.run.app` across `/`, `/bioritm/compatibilitate`, `/ads.txt`, `/api/health`, and `/api/og/calea-vietii/3` (`177207` PNG bytes) with Vercel analytics disabled.
- Cutover COMPLETE (`2026-11-19`): Created `$0` Cloud Run Domain Mappings for `www.spirithub.ro` and `spirithub.ro`, updated Cloudflare DNS (`CNAME ghs.googlehosted.com` + 4 `A` + 4 `AAAA`, rollback values `216.198.79.1` and `07cdae1f44a2a3e7.vercel-dns-017.com` documented, TXT records untouched), created edge `301` redirect ruleset `f2946c6556c8477abe9f67cdde4d7fac`, verified managed TLS certs across all Google edge POPs, enabled `proxied: true` (`ttl: 1`) under `strict` SSL, and passed all 7 live production checks (`https://www.spirithub.ro/` `200` with `server: cloudflare`, no `x-vercel-id`, no `_vercel/insights`, `/bioritm/compatibilitate` `200`, `/ads.txt` `200`, `/api/health` `200`, `/api/og/calea-vietii/3` `200` `image/png` `177830` bytes, and apex `301` redirects preserving path + query string).

## 2026-11-19 - Launch Personal Year calculator, guide, and AdSense privacy updates (Sprint 3)

- Evidence:
  - Seasonal Romanian demand peaks between late November and January around `an personal 2027`, `calculator an personal`, and `calcul an personal`, while Search Console showed `https://www.spirithub.ro/numerologie` earning only `65` impressions (`5` clicks, avg pos `15.2`) and `/numerologie/calea-vietii` (`166` impressions, `4` clicks) lacking a companion forward-looking cycle tool.
  - External owner updates (`2026-11-19`): human confirmed Google Pay / Google Wallet holds are clear, postponed 2Performant affiliate integration for now, and confirmed full autonomous agent ownership (`AGENTS.md` updated at commit `4836e96`).
  - Technical inspection showed `app/confidentialitate/page.tsx` still cited `Vercel Analytics și Speed Insights` (disabled on Cloud Run), `app/ghiduri/[slug]/page.tsx` lacked the planned `contentFooter` `<AdSlot>`, `Dockerfile` lacked `NEXT_PUBLIC_ADSENSE_SLOT_*` build args, and Cloudflare Web Analytics (`site_tag: e6bf2f31ee304ca794bb38487b86b46d`, `token: 7ee095a5f5fa4ea3b476d68fbecc7529`) is active at `$0` via proxy auto-injection.
- Decision:
  - Build and launch `/numerologie/an-personal` plus companion methodology guide `/ghiduri/ce-este-anul-personal-in-numerologie` ahead of the December to January seasonal wave, with `?date=` prefill cross-links from and to `/numerologie/calea-vietii` and `/bioritm` to increase pages per session.
  - Fix `/confidentialitate` accuracy for Cloud Run + Cloudflare Web Analytics + AdSense GDPR consent, mount dormant `adSlots.contentFooter` on guide pages, and wire `NEXT_PUBLIC_ADSENSE_SLOT_*` build args in `Dockerfile` so manual ad activation requires only one redeploy once AdSense flips to `Ready`.
- Change made:
  - Added domain seam `lib/personal-year.ts` (`PersonalYearNumber` `1..9` strict reduction, `getRecommendedTargetYear` switching to next year from November onward, transparent step breakdown, 9-year timeline) and `data/interpretations/personal-year.json` (`1..9` entries with `reflection_questions`, zero em/en dashes, zero decorative emojis), plus `'personal-year'` integration in `lib/interpretations.ts`.
  - Shipped `/numerologie/an-personal` (`app/numerologie/an-personal/page.tsx` + `client.tsx`) with static metadata, `BreadcrumbSchema`, `FAQPage` JSON-LD, accessible radio-group + conditional year input (`aria-invalid` + polite live announcements), 9-year cycle switcher, `<AdSlot slotId={adSlots.resultInline} />`, and `?date=` cross-links.
  - Added `ce-este-anul-personal-in-numerologie` to `data/guides.ts`, updated `app/numerologie/page.tsx`, `app/numerologie/calea-vietii/client.tsx`, `app/despre/page.tsx`, and `app/sitemap.ts`, wired `adSlots.contentFooter` on `app/ghiduri/[slug]/page.tsx`, updated `app/confidentialitate/page.tsx`, updated `Dockerfile`, and added `tests/personal-year.test.ts` plus updated `tests/content-quality.test.ts` and `tests/biorhythm-guides-indexing.test.ts`.
- Expected result: Capture seasonal Romanian `an personal 2027` organic search traffic, raise session depth between calculators, keep privacy disclosures accurate for AdSense review, and enable zero-friction slot activation once approved.
- Review date: 2026-12-03 (alongside ~`2026-11-26` Search Console indexing check and AdSense site status recheck).
- Outcome: Commit `d37a0f3` passed `bun test` (`42 pass, 0 fail`), `bun run typecheck`, `bun run lint`, `bun run build` (`30` static routes), and `CLOUD_RUN_BUILD=true bun run build`. Deployed Cloud Run revision `spirithub-web-00002-p5p` (`europe-west1`) serving 100% traffic; verified live HTTP `200` (`server: cloudflare`) across `/`, `/numerologie/an-personal`, `/numerologie/an-personal?date=1990-07-14&year=2027`, `/ghiduri/ce-este-anul-personal-in-numerologie`, `/confidentialitate`, `/numerologie`, `/sitemap.xml`, `/api/health`, and `/ads.txt`, plus live Cloudflare Web Analytics beacon injection on browser HTML responses.

## 2026-12-07 - Remediate AdSense Low value content rejection (Sprint 4)

- Evidence:
  - On `2026-11-28`, Google AdSense marked `spirithub.ro` as `Needs attention` with one issue: `Low value content` (`Policy center: No current issues`, ownership verified, payments profile complete).
  - Live SSR audit of all 23 sitemap URLs on `2026-12-07` measured thin initial HTML caused by client-only skeletons and short pages: `/` (`66` words), `/bioritm/energia-zilei` (`62` words), `/mesaj-zilnic` (`80` words), `/numerologie/numar-zilnic` (`124` words), `/bioritm/critice` (`128` words), `/numerologie/nume-destin` (`144` words), `/despre` (`146` words), `/numerologie/calea-vietii` (`150` words), `/numerologie/compatibilitate` (`175` words), and only 7 guides averaging `542` words (`413` to `646`).
  - Site had no persistent global header navigation, `GET /contact` returned `404`, and `spirithub.ro` had zero DNS MX records for `contact@spirithub.ro`.
- Decision:
  - Do not click `Request review` immediately. Fix every measured structural and content gap first, publish crawlable Romanian reference pages targeting high-intent long-tail queries (`calea vietii 1..33`, `an personal 1..9`), deploy to Cloud Run, and wait 2 to 4 weeks for indexing and traffic growth before requesting re-review.
  - Preserve proven metadata and H1 ownership on `/`, `/bioritm`, and `/numerologie/compatibilitate`.
- Change made:
  - Added responsive sticky `<SiteHeader />` (`components/layout/site-header.tsx`, `app/globals.css`, `app/layout.tsx`) using native Popover API + `ResizeObserver` fit detection (`modern-web-guidance` `navbar`) and expanded `components/layout/legal-footer.tsx`.
  - Created static `/contact` (`app/contact/page.tsx`, `296` SSR words) and expanded `/despre` (`445` SSR words).
  - Added server-rendered Romanian explanatory sections to `/`, `/bioritm/energia-zilei`, `/bioritm/critice`, `/mesaj-zilnic`, `/numerologie/numar-zilnic`, `/numerologie/nume-destin`, and `/numerologie/compatibilitate` (raising `/` to `383` SSR words and every daily/calculator route to `244` to `536` SSR words).
  - Created typed reference library `data/numerology-reference.ts` and 21 static reference routes (`/numerologie/calea-vietii/[numar]` for `1..9, 11, 22, 33` and `/numerologie/an-personal/[numar]` for `1..9`, measuring `674` to `840` SSR words each) with mathematically verified worked examples, JSON-LD (`Article`, `FAQPage`, `BreadcrumbSchema`), `<AdSlot slotId={adSlots.contentFooter} />`, and directory cross-links from both calculators.
  - Expanded all 7 methodology guides in `data/guides.ts` to `936` to `1,019` SSR words each (`updatedAt: "2026-12-07"`), expanded `app/sitemap.ts` to `45` URLs, and added `tests/adsense-readiness.test.ts` (`50 pass, 0 fail`).
- Expected result: Eliminate thin-page and navigation signals for AdSense review while capturing long-tail Romanian search demand across 21 new static numerology pages and deeper guides.
- Review date: 2026-12-28 to 2027-01-05 (check Search Console indexing across all 45 URLs and Cloudflare Web Analytics trend, verify Cloudflare Email Routing for `contact@spirithub.ro`, then request AdSense review).
- Outcome: Verified locally (`bun test` 50 pass, `typecheck`, `lint`, `build`, `CLOUD_RUN_BUILD=true`, 45-URL SSR audit, desktop and mobile browser QA) and deployed to Cloud Run on `2026-12-07`.

## 2026-12-07 - Enable $0 Cloudflare edge caching for static HTML and OG PNGs

- Evidence:
  - Cloudflare Zone Analytics (`Nov 30 to Dec 7`, `15.44k` requests) measured a `10.65%` request cache hit rate (`7.44k` `Dynamic`), paired with Cloud Run `min=0` scaling and Cloudflare Web Analytics P75 FCP of `4,140 ms` and Page Load of `7,654 ms`.
  - Live baseline HTTP probes on `https://www.spirithub.ro` showed `cf-cache-status: DYNAMIC` across all static HTML routes (`Cache-Control: s-maxage=31536000`), `/numerologie/compatibilitate` (`private, no-cache, no-store`), `/sitemap.xml`, `/ads.txt`, and `/api/og/calea-vietii/3` (`2,952.6 ms` to `5,341.5 ms` TTFB despite `s-maxage=2592000`).
  - Route audit identified two caching hazards for a naive catch-all rule: Next.js App Router returns `text/x-component` on the same URL when `RSC: 1` is present (`Vary: rsc, next-router-*`, which Cloudflare Free ignores), and `/mesaj-zilnic` plus `/bioritm/critice` are `force-dynamic` server-rendered routes that depend on Bucharest calendar date or `?date=`.
- Decision:
  - Deploy two Free-plan (`$0`) Cloudflare Cache Rules in ruleset `81976b4d25034f5994604f1074a28fb5` (`http_request_cache_settings`) instead of modifying origin code or paying for min-instances.
  - Exclude `/api/*`, `/_next/*`, `/mesaj-zilnic`, `/bioritm/critice`, `?_rsc`, and all Next.js RSC/router headers (`rsc`, `next-router-prefetch`, `next-router-segment-prefetch`, `next-router-state-tree`, `next-action`) from HTML edge caching.
  - Override Edge TTL to `1 day` (`86400s`) for HTTP `200` only (`300-599` set to `No cache`) so static routes do not stick for 1 year (`s-maxage=31536000`), while `/numerologie/compatibilitate` and `/numerologie/calea-vietii` (`200` static HTML, `307` invalid-param redirects) edge-cache cleanly and keep `Browser TTL: Respect origin` for instant deploy purge propagation.
  - Cache `/api/og/*` in a second rule respecting origin `Cache-Control` (`30d`).
- Change made:
  - Created Rule 1 `Cache static HTML and XML pages` (`7399a0d76296448ebbd39ad9f8d61188`) and Rule 2 `Cache dynamic OG PNG images` (`196cb0e2988546ccacb198e5f5050ef6`) on Cloudflare zone `spirithub.ro` (`b13d899fa0d5a42855fcdfee97998d6c`).
  - Documented post-deploy Cloudflare cache purge reminder in `docs/dev-brief.md`.
- Expected result: Serve static HTML and OG images directly from local Cloudflare POPs (such as Bucharest `OTP`), cutting P75 FCP below `1,000 ms` and eliminating most Cloud Run `min=0` wakeups at `$0`.
- Review date: 2026-12-14 (check 7-day Cloudflare Zone Analytics cache hit rate and Cloudflare Web Analytics P75 FCP / LCP / Page Load).
- Outcome: Live verification (`16/16` safety assertions, `0` failures) confirmed `cf-cache-status: HIT` with persistent `Age` across `/`, `/bioritm`, `/numerologie/compatibilitate`, `/numerologie/an-personal`, `/ghiduri/*`, `/numerologie/calea-vietii/7`, `/ads.txt`, `/sitemap.xml`, and `/api/og/calea-vietii/3`. Pure edge wait time at `OTP` dropped to `20.5 ms` to `40.4 ms` (`67.0 ms` to `85.4 ms` full cold-TLS TTFB, vs `128.3 ms` warm origin wait on uncached `/mesaj-zilnic`), and `/api/og/calea-vietii/3` dropped from `2,952.6 ms` to `5,341.5 ms` down to `68.9 ms` TTFB (`29.6 ms` pure edge wait). Confirmed zero RSC cache poisoning, `DYNAMIC` preserved on `/mesaj-zilnic`, `/bioritm/critice`, `/api/health`, and `RSC: 1` requests, `307` and `404` uncached, and both Cloudflare Web Analytics beacon and AdSense script intact on cached `HIT` HTML.

## 2026-12-23 - Edge caching review, 45-URL indexing audit, and RSC/canonical/FCP fixes

- Evidence:
  - 7-day Cloudflare Zone Analytics (`2026-12-16` to `2026-12-23`, `17,582` requests) showed `18.58%` request cache hit rate (`3,266 / 17,582`) alongside `45.29%` byte cache hit rate (`67.3 MB / 148.6 MB`). Status and content-type breakdown plus `1,000` Cloud Run request logs traced the gap to:
    - `5,208` (`29.6%`) `unknown` (`text/x-component`) Next.js eager viewport `?_rsc=...` prefetch bursts (`159 / 159` query-string origin requests = `31.8%` of all Cloud Run traffic), intentionally bypassed by Cloudflare Cache Rule 1.
    - `3,267` (`18.6%`) edge `301` redirects (zero origin hits, excluded from Cloudflare `cachedRequests`).
    - `3,105` (`17.7%`) uncached `404` probes (`230 / 1,000` Cloud Run hits, led by `/*.js.map`, `/.env*`, `/wp-content/*`, occasionally waking `min=0` with `2.76s` cold starts).
    - `public/` static assets (`/images/background.avif`, `/og-image.jpg`, `/icon-*.png`) returning `Cache-Control: public, max-age=0`, causing Cloudflare `REVALIDATED` (`304`) round-trips to Cloud Run (`86 / 1,000` origin hits, with cold-start `304`s taking `1.4s` to `3.0s`).
  - 7-day Cloudflare RUM (`199` vitals events, `87` visits) showed global P75 FCP `3,196 ms` above P75 LCP `1,224 ms`. Segmenting by country, device, and path revealed real Romanian users (`RO`, `n = 156`, `78.4%` of vitals) are already fast: FCP P50 `756 ms`, FCP P75 `1,224 ms` (Mobile `976 ms`), LCP P75 `724 ms`, INP `200 ms`, CLS `0`, and core landing pages all sit below `1,000 ms` P75 FCP (`/bioritm` `932 ms`, `/bioritm/compatibilitate` `756 ms`, `/numerologie/compatibilitate` `844 ms`, `/numerologie/an-personal` `624 ms`). Global FCP was skewed by `39 / 43` (`91%`) visits to `/` being direct foreign Windows Chrome / `ChromeHeadless` requests (FR, JP, VN, SG, IE, GB, HK, US, DE, MD, MA) with `570 ms` to `3,015 ms` TCP/TLS connect times (`/` FCP P75 `4,764 ms`). Even on Romania Desktop (`68 ms` TTFB), `/` FCP P50 was `1,520 ms` because `app/page.tsx` hid the hero `<h1>` behind `animate-fade-in` (`opacity: 0` at frame 1).
  - Live Google Search Console URL Inspection API audit of all `45` sitemap URLs + apex variants confirmed `45 / 45` (`100%`) `PASS` / `Submitted and indexed` (including all `21` Sprint 4 numerology reference pages and `/contact`). The new `/numerologie/an-personal/*` cluster is already earning organic clicks and positions `4.3` to `8.2`. Both `http://spirithub.ro/` and `https://spirithub.ro/` return single-hop `301` to `https://www.spirithub.ro/` and report `Page with redirect` with `googleCanonical: https://www.spirithub.ro/` (last crawled `2026-12-20`), confirming the `1` click / `3` impressions on `http://spirithub.ro/` are residual attribution.
  - GSC inspection caught a real Next.js 16 streaming-metadata defect: `4` dynamic routes (`/numerologie/calea-vietii`, `/numerologie/compatibilitate`, `/bioritm/critice`, `/mesaj-zilnic`) had `userCanonical: null` because Next.js streamed `<link rel="canonical">` inside `<body>` (bytes `17,538` to `31,026`, past `</head>` at byte ~`2,000`) even for `Googlebot`. `9` older routes also still hold pre-`2026-12-07` `lastCrawlTime`, confirming the planned AdSense re-review hold until `2026-12-28` to `2027-01-05`.
- Decision:
  - Keep AdSense `Request review` held until `2026-12-28` to `2027-01-05` while older routes re-crawl.
  - Fix all four verified technical gaps in repo without changing proven SEO copy or metadata titles/descriptions: disable eager viewport RSC prefetch bursts on global nav/footer/homepage links, add `htmlLimitedBots: /.*/` for blocking `<head>` canonicals, add 30-day `Cache-Control` for `public/` image/icon assets (excluding `/ads.txt`), remove `animate-fade-in` from the `/` hero heading wrapper, and encode byte hit rate + Romania-filtered P75 CWV into `scripts/status.ts` as an always-on check.
- Change made:
  - Updated `next.config.ts` (`htmlLimitedBots: /.*/` + `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` on `/images/:path*`, `/og-image.jpg`, `/icon-192.png`, `/icon-512.png`).
  - Added `prefetch={false}` across `<Link>` elements in `components/layout/site-header.tsx`, `components/layout/legal-footer.tsx`, and `app/page.tsx`, and removed `animate-fade-in` from the `/` hero wrapper in `app/page.tsx`.
  - Upgraded `scripts/status.ts` and `tests/status-cli.test.ts` with `zone.cacheByteHitRatePct` and `webAnalytics.romaniaP75`, and added `tests/edge-caching-readiness.test.ts`.
- Expected result: Cut Cloud Run origin hits by ~`30%` (eliminating `?_rsc=...` bursts and `public/` asset `304` cold-start revalidations), restore `<link rel="canonical">` inside `<head>` on all 4 dynamic routes, improve first-frame paint on `/`, and surface clean Romanian CWV in every `bun run status` run.
- Review date: 2026-12-30 (7 days after Cloud Run deploy + Cloudflare purge; also recheck Search Console `lastCrawlTime` and `userCanonical` before requesting AdSense review).
- Outcome: Shipped commits `3c67ad2` and `2f598ac` to `main` and deployed Cloud Run revision `spirithub-web-00004-rkk` (`europe-west1`, `100%` traffic) on `2026-12-23`. Enabled `$0` Cloudflare **Smart Tiered Cache** (`Caching > Tiered Cache`, `Active`) and ran **Purge Everything** (`Caching > Configuration`). Live production verification against `https://www.spirithub.ro` confirmed `MISS -> HIT` on `/`, `/numerologie/calea-vietii`, `/numerologie/compatibilitate`, `/images/background.avif`, `/og-image.jpg`, `/icon-192.png`, `/icon-512.png`, and `/ads.txt`; `<link rel="canonical">` strictly inside `<head>` on all 4 dynamic routes (`calea-vietii` byte `2,398`/`3,910`, `compatibilitate` `2,405`/`4,064`, `critice` `2,224`/`3,744`, `mesaj-zilnic` `2,132`/`3,599`); `DYNAMIC` preserved on `/bioritm/critice` and `/mesaj-zilnic`; `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` on `public/` images/icons (`max-age=0` preserved on `/ads.txt`); `animate-fade-in` absent from the `/` hero wrapper; and single-hop `301` on `http://spirithub.ro/` and `https://spirithub.ro/`.


## 2026-12-23 - Romanian competitor audit, 3-model second opinion, and #1 in RO master plan

- Evidence:
  - Live HTTP, sitemap, schema, diacritics, and Chromium browser audit of 20+ Romanian spiritual/calculator competitors (`docs/research/2026-12-23-romanian-competitor-seo-and-number-one-plan.md`) confirmed `calcule.ro` (`Under construction / 2000-2026`, `404` on biorhythm routes), `online.ro/bioritm` (`502 Bad Gateway`, broken HTTPS), and `citiredestin.ro` (`404` Replit stub) are offline, while active benchmarks are `eastrolog.ro` (~`250K+` visits/mo est.), `zodiacool.ro` (~`145.9K` visits/mo est., AS `39`, `3,233` HTML URLs, zero display ads), `astrozone.ro` (`204` URLs, Next.js), `zodiacsign.ro` (`738` URLs), `taronumerologie.ro` (`3.38 MB` homepage HTML, strong interactive Destiny Matrix UX), and `matriceadestinului.ro` (Angular CSR, `10/11` sections paywalled).
  - Live `bun run status` (`2026-12-23T09:21:41Z`) showed `151` clicks / `2,767` impressions / `5.46%` CTR over 28 days (`33` clicks / `533` imp / `6.19%` CTR over 7 days), `45 / 45` indexed URLs, and RO mobile P75 `LCP = 724 ms`, `FCP = 976 ms`, `CLS = 0`.
  - Three-model adversarial second opinion (`pro`, `flash`, `inherit`) verified live codebase bugs (`app/numerologie/page.tsx:41-44` `15.08.1990 = 33` vs `lib/numerology.ts = 6`; `lib/numerology.ts:242` `[3, 4]` shadowing `[4, 3]` `30%` documented in `data/guides.ts:295`; `app/layout.tsx:14,20` missing `latin-ext`; duplicate `<h1>` on `/bioritm/energia-zilei`, `/mesaj-zilnic`, and `/numerologie/numar-zilnic`; `components/ui/calendar.tsx:37-41` hardcoded `"default"` English months), identified Romania's #1 numerology keyword gap (`Cifra Destinului` = birth date in RO), flagged `512Mi` OG OOM and `Cache-Control` / `?name1=` cache-poisoning hazards, and rejected 500-800 URL portal sprawl as a Scaled Content Abuse and AdSense re-rejection risk.
- Decision:
  - Position SpiritHub.ro narrowly as **Romania's #1 deterministic birth-date and name self-discovery utility** (the free, zero-install, zero-paywall web alternative to `Secretul Numerelor`).
  - Explicitly cut Dream Dictionary (`/vise`), Zodiac Compatibility (`78` pairs), Natal Charts, Chinese Zodiac, Tarot Draw, secondary biorhythm curves, and 2005 iframe widgets from the 12-month plan.
  - Execute a 4-stage plan (`docs/superpowers/plans/2026-12-23-number-one-ro-implementation-plan.md`): Stage 0 pre-AdSense bug fixes + **Cloudflare Workers Analytics Engine** (`$0`, `100K/day` free, zero Cloud Run wakeups) funnel telemetry; hold AdSense review until `2027-01-06`–`2027-01-12` when all 3 crawl/canonical/hygiene gates clear; Stage 1 `Cifra Destinului` intent alignment + `localStorage` profiles + WhatsApp 2-player challenge + `.ics` calendar export; Stage 2 `/numerologie/profil-complet`, `/numerologie/patratul-lui-pitagora`, and `/numerologie/matricea-destinului` (`+22` Arcana pages); Stage 3 `45` core numerology compatibility pairs + `$0` creator/PR authority engine; evaluate PFA + `59-89 lei` instant PDF pivot at `≥3,000` RO visits/mo, `<$1.00` RPM, and `≥100` waitlist signups.
- Change made:
  - Committed `docs/research/2026-12-23-romanian-competitor-seo-and-number-one-plan.md`, `docs/research/2026-12-23-number-one-ro-final-plan.md`, `docs/superpowers/plans/2026-12-23-number-one-ro-implementation-plan.md`, and updated `docs/dev-brief.md` + `docs/growth-log.md`.
- Expected result: Eliminate live trust/accuracy bugs and instrument funnel telemetry before AdSense re-review, then compound focused Romanian numerology and biorhythm traffic toward `1,200-3,000` real RO visits/mo by Day 90 and `10,000-30,000` (upside `35K-80K`) by Day 365.
- Review date: 2027-01-06 (AdSense re-review gate check) and 2027-01-23 (Day 30 Stage 0+1 KPI review).
- Outcome: Plan committed on `main`; Stage 0 (`PR 0A` `51342d6`, `PR 0B` `1256c42`, `PR 0C` `8910733`) implemented and verified locally on `2026-12-23`.

## 2026-12-23 - Implement Stage 0 pre-AdSense hygiene, cost guards, and cookieless telemetry

- Evidence:
  - Baseline audit confirmed live math contradiction in `/numerologie` FAQ (`15 august 1990 = 33` vs `lib/numerology.ts = 6`), shadowed `[4, 3]` compatibility rule in `lib/numerology.ts` returning `60%` instead of documented `30%`, missing `latin-ext` font subsets on `Inter`/`Cinzel`, duplicate `<h1>` on 3 daily routes, English month labels (`"default"`) in `components/ui/calendar.tsx`, unbounded `/api/og/energia-zilei/[date]` route, `<script type="speculationrules">` contradicting `prefetch={false}` in Next.js App Router, and `force-dynamic` Cloud Run wakeups on `/mesaj-zilnic`.
  - Live Cloudflare API permission probe confirmed `analytics_engine/sql` (`200`) and `workers/scripts` (`200`) work with the existing token while `workers/routes` returned `403`.
- Decision:
  - Ship Stage 0 in three sequential verified commits (`51342d6`, `1256c42`, `8910733`) before the `2027-01-06` to `2027-01-12` AdSense re-review window without touching Cloudflare bot/cache settings, `Cache-Control` on `/numerologie/calea-vietii` or `/numerologie/compatibilitate`, or proven `/`, `/bioritm`, `/numerologie/compatibilitate` metadata.
  - Ship both the Cloudflare Worker (`workers/telemetry/` -> Analytics Engine dataset `spirithub_events`) and a matching Next.js `/api/e` structured-log fallback route (`204 No Content`, strict 512-byte allowlist) so telemetry works cleanly in local dev, tests, and Cloud Run immediately and switches to zero-wakeup edge ingestion once the Cloudflare Worker route is attached.
- Change made:
  - `51342d6` (`PR 0A`): fixed `/numerologie` and `/numerologie/calea-vietii` FAQ copy/math, removed `[3, 4]` from `neutralPairs` + added exhaustive 144-pair matrix test, added `"latin-ext"` to `Inter`/`Cinzel`, demoted card `<h1>`s to `<h2>`, localized calendar dropdowns to `"ro-RO"`, and added `lib/date-input.ts` + direct `ZZ.LL.AAAA` numeric typing in `components/ui/date-picker.tsx`.
  - `1256c42` (`PR 0B`): added `WebApplication` JSON-LD on all 7 calculator routes, added `image` to all 28 `Article` JSON-LD blocks, added `openGraph`/`twitter` to 4 static pages, moved `energia-zilei-cum-sa-o-folosesti` to `"Bioritm"` with reciprocal links to `ce-este-anul-personal-in-numerologie`, bounded `/api/og/energia-zilei/[date]` to `today ± 7 days` and wired `<ShareButton>` on `EnergiaZileiCard`, removed `<script type="speculationrules">`, and staticized `/mesaj-zilnic` (`force-static` + Bucharest client-date hydration).
  - `8910733` (`PR 0C`): added `lib/telemetry-schema.ts`, `lib/telemetry.ts`, `components/shared/guide-cta-link.tsx`, `app/api/e/route.ts`, `workers/telemetry/`, wired `calc_complete`, `share_click`, and `guide_to_tool_click`, and extended `scripts/status.ts` with 7d Analytics Engine SQL funnel reporting.
- Expected result: Eliminate trust and indexing defects ahead of AdSense re-review, cut unnecessary Cloud Run origin wakeups ahead of the `2027-01-08` `$300` GCP credit expiry, and establish baseline conversion rates (`calc_complete`, `share_click`, `guide_to_tool_click`) before Stage 1.
- Review date: 2027-01-06 (post-deploy AdSense gate verification and 7d funnel check).
- Outcome: Pushed to `origin/main` (`7d97adb`), deployed Cloud Run revision `spirithub-web-00005-z5j` (`europe-west1`, `100%` traffic), updated Cloudflare Cache Rule 1 to edge-cache static `/mesaj-zilnic`, ran Purge Everything, created `spirithub-telemetry` with `EVENTS -> spirithub_events` binding and `www.spirithub.ro/api/e` route, and verified live `MISS -> HIT` on `/`, `/mesaj-zilnic`, `/bioritm`, `/bioritm/energia-zilei`, `/numerologie`, `/numerologie/calea-vietii`, `/numerologie/compatibilitate`, and `/ghiduri/energia-zilei-cum-sa-o-folosesti`, `<head>` canonicals on all checked routes, `400` + `no-store` on `/api/og/energia-zilei/2020-01-01`, `200` PNG on `/api/og/energia-zilei/2026-12-23?format=story`, and `204` on direct Cloud Run `POST /api/e`. One remaining step: paste/deploy worker code into `spirithub-telemetry` (Quick Edit uses a separate editor origin).
