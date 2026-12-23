# SpiritHub.ro #1 in Romania Implementation Plan

> **Status:** Approved (`2026-12-23`), reconciled after live competitive audit and 3-model adversarial second opinion (`pro`, `flash`, `inherit`).
> **Supporting docs:** [Competitive Audit](../../research/2026-12-23-romanian-competitor-seo-and-number-one-plan.md), [Reconciled Master Strategy](../../research/2026-12-23-number-one-ro-final-plan.md), [July 2026 Demand & WTP Research](../../research/2026-07-26-romanian-demand-pockets-spirit-hub-v2.md).

**Goal:** Make SpiritHub.ro Romania's #1 deterministic birth-date and name self-discovery utility (the free, zero-install, zero-paywall, zero-popup web alternative to `Secretul Numerelor`) within `$0` out-of-pocket spend and `persoană fizică` constraints.

**Positioning:** *"SpiritHub.ro — Harta ta personală din data nașterii: bioritm, cifra destinului, matrice și compatibilitate, gratuit și fără cont."*

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Bun, Google Cloud Run (`europe-west1`, `512Mi`, `min=0`, `max=2`), Cloudflare Free CDN + Cloudflare Workers Analytics Engine (`100K` free writes/day).

## Global Constraints & Guardrails

- **Budget & Legal:** `$0` out-of-pocket cash; `persoană fizică` legal boundary until monetization pivot triggers fire.
- **AdSense Hold Window:** Keep `Request review` held until **`2027-01-06` to `2027-01-12`** and verify all 3 gates first: (1) all `9` pre-Dec-7 URLs show `lastCrawlTime >= 2026-12-07` in GSC, (2) all `4` dynamic routes report valid `userCanonical`, and (3) Stage 0 is deployed. Do **not** touch Cloudflare bot rules, origin `Cache-Control` on `/numerologie/calea-vietii` or `/numerologie/compatibilitate`, or proven `/`, `/bioritm`, `/numerologie/compatibilitate` metadata before AdSense flips to `Ready`.
- **OG Image Safety (`512Mi` RAM):** Every `/api/og/*` route must use **finite or bounded keys only** (`1..33`, `0..100`, `1..22`, archetypes, or `today ± 7d`) so arbitrary birth dates cannot cause OOM or cache-miss exhaustion.
- **Explicit 12-Month Cut List:** Do NOT build Dream Dictionary (`/vise`, 200–500 pages), Zodiac Compatibility (`78` pairs + `12` hubs), Natal Chart / Ascendant, Chinese Zodiac, Tarot Draw, embeddable `<iframe>` widgets, secondary biorhythm curves (`38/43/53d`), Light/Dark theme toggle, or `@media print` PDF export.
- **Verification Bar (Every Code PR):** `bun test`, `bun run typecheck`, `bun run lint`, `bun run build`, `CLOUD_RUN_BUILD=true bun run build`, plus live desktop (`1280×800`) and mobile (`390×844`) browser checks and post-deploy HTTP verification (`cf-cache-status`, `<head>` canonicals, zero console errors).

---

## Stage 0. Pre-AdSense Hygiene, Bug Fixes & Cookieless Telemetry (Week 1)

Safe to ship immediately before `2027-01-06`–`2027-01-12` AdSense re-review.

### PR 0A. Romanian Accuracy, Typography & Core Bug Fixes

**Files:**
- Modify: `app/numerologie/page.tsx`
- Modify: `lib/numerology.ts`
- Modify: `app/layout.tsx`
- Modify: `components/bioritm/energia-zilei-card.tsx`
- Modify: `components/oracle/oracle-card.tsx`
- Modify: `components/numerologie/daily-card.tsx`
- Modify: `components/ui/calendar.tsx`
- Modify: `components/ui/date-picker.tsx`
- Modify / Create: `tests/numerology-compatibility.test.ts` (or extend `tests/architecture-seams.test.ts`)

- [ ] **Step 1: Fix live math contradiction on `/numerologie` FAQ.** Update `app/numerologie/page.tsx` (lines 41–44) so the `15 august 1990` example matches `lib/numerology.ts` separate-component reduction (`15 -> 6`, `8 -> 8`, `1990 -> 1`, sum `15 -> 6`, not `33`), and replace `"un singur digit"` with `"o singură cifră"`.
- [ ] **Step 2: Fix unreachable `[4, 3]` compatibility rule.** Remove `[3, 4]` from `neutralPairs` in `lib/numerology.ts` (line 242) so `(3, 4)` and `(4, 3)` return `30%` as documented in `data/guides.ts` (line 295). Add an exhaustive pair-matrix unit test covering all `1..9, 11, 22, 33` pairs symmetrically.
- [ ] **Step 3: Fix Romanian typography subset.** Add `"latin-ext"` to `Inter` and `Cinzel` in `app/layout.tsx` (lines 12–22) so `ș` and `ț` render natively instead of falling back to system fonts.
- [ ] **Step 4: Fix all 3 duplicate `<h1>` daily routes.** Demote card titles from `<h1>` to `<h2>` in `components/bioritm/energia-zilei-card.tsx` (line 39), `components/oracle/oracle-card.tsx` (line 45), and `components/numerologie/daily-card.tsx` (line 91).
- [ ] **Step 5: Localize calendar dropdown & add direct `DD.MM.YYYY` input.** Fix `components/ui/calendar.tsx` (lines 37–41) to format month dropdowns with `"ro-RO"` instead of `"default"` (`Jan..Dec`), and add direct `DD.MM.YYYY` numeric typing alongside the popover picker in `components/ui/date-picker.tsx`.
- [ ] **Step 6: Verify PR 0A.** Run `bun test`, `bun run typecheck`, `bun run lint`, `bun run build`, plus desktop/mobile browser QA across `/bioritm`, `/numerologie`, `/bioritm/energia-zilei`, `/mesaj-zilnic`, `/numerologie/numar-zilnic`.

---

### PR 0B. Additive Schema, OG Hardening & Cloud Run Cost Guard

**Files:**
- Modify: `components/shared/json-ld.tsx`
- Modify: `app/bioritm/page.tsx`, `app/bioritm/compatibilitate/page.tsx`, `app/numerologie/calea-vietii/page.tsx`, `app/numerologie/an-personal/page.tsx`, `app/numerologie/nume-destin/page.tsx`, `app/numerologie/compatibilitate/page.tsx`
- Modify: `app/ghiduri/[slug]/page.tsx`, `app/numerologie/calea-vietii/[numar]/page.tsx`, `app/numerologie/an-personal/[numar]/page.tsx`
- Modify: `app/ghiduri/page.tsx`, `app/despre/page.tsx`, `app/confidentialitate/page.tsx`, `app/termeni/page.tsx`
- Modify: `data/guides.ts`
- Modify: `app/api/og/energia-zilei/[date]/route.tsx`, `components/bioritm/energia-zilei-card.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/mesaj-zilnic/page.tsx`
- Modify / Create: `tests/adsense-readiness.test.ts` or `tests/edge-caching-readiness.test.ts`

- [ ] **Step 1: Add `WebApplication` JSON-LD & `Article.image`.** Emit `WebApplication` (`isAccessibleForFree: true`, `inLanguage: "ro"`, `applicationCategory: "UtilitiesApplication"`) on all calculator pages. Add `image` to all `28` `Article` JSON-LD blocks (7 guides + 21 reference pages). Add `openGraph` and `twitter` metadata to `/ghiduri`, `/despre`, `/confidentialitate`, and `/termeni`.
- [ ] **Step 2: Fix guide taxonomy & cross-linking.** Change `energia-zilei-cum-sa-o-folosesti` category from `"Numerologie"` to `"Bioritm"` and add reciprocal links to `ce-este-anul-personal-in-numerologie` in `data/guides.ts`.
- [ ] **Step 3: Guard and wire `/api/og/energia-zilei/[date]`.** Restrict `/api/og/energia-zilei/[date]` to `today ± 7 days` (return `400` or redirect outside window so arbitrary dates cannot OOM `512Mi` Cloud Run), then mount `<ShareButton contentType="energia-zilei" ... />` on `components/bioritm/energia-zilei-card.tsx`.
- [ ] **Step 4: Scope `speculationrules` & staticize `/mesaj-zilnic`.** Remove or restrict `<script type="speculationrules">` in `app/layout.tsx` (lines 80–99) so Chromium stops issuing uncached prefetch bursts. Convert `/mesaj-zilnic` off `force-dynamic` to a static shell with Bucharest client-date hydration (matching `/numerologie/numar-zilnic`) ahead of the `2027-01-08` `$300` GCP credit expiry.
- [ ] **Step 5: Verify PR 0B.** Run full Bun suite + `CLOUD_RUN_BUILD=true bun run build` and verify JSON-LD, OG bounds, and static build output.

---

### PR 0C. `$0` Cookieless Funnel Telemetry (Cloudflare Workers Analytics Engine — Approved Choice)

**Architecture decision (locked `2026-12-23`):** Use **Cloudflare Workers Analytics Engine** (`$0`, `100K` free writes/day, `0` Cloud Run wakeups, queried directly via Cloudflare GraphQL API inside `scripts/status.ts`).

**Files:**
- Create: `workers/telemetry/` (tiny Cloudflare Worker handling `POST /api/e` on `www.spirithub.ro/api/e`, writing to Analytics Engine dataset `spirithub_events`)
- Create: `lib/telemetry.ts` (strictly post-interaction `navigator.sendBeacon("/api/e", ...)` helper; zero cookies, zero PII)
- Modify: calculator clients + `components/shared/share-button.tsx` + guide CTAs (pass guide origin via `sessionStorage`, never `?utm_`)
- Modify: `scripts/status.ts` + `tests/status-cli.test.ts` (surface 7d funnel counts in `bun run status`)

- [ ] **Step 1: Provision Cloudflare Worker + Analytics Engine dataset.** Route `https://www.spirithub.ro/api/e` to a minimal Worker accepting `{ event, route, tool, method?, is_returning }` only (`POST`, CORS same-origin, max payload `512` bytes, drop any unexpected fields).
- [ ] **Step 2: Wire client `sendBeacon` events.** Emit strictly post-interaction (zero FCP/LCP/INP impact): `calc_complete`, `share_click` (`method: "whatsapp" | "copy" | "image"`), `guide_to_tool_click`, `saved_profile_used`. Never send birth dates, names, IPs, or cookies.
- [ ] **Step 3: Extend `bun run status`.** Query Cloudflare GraphQL Analytics Engine for 7d event counts alongside GSC and RUM metrics.
- [ ] **Step 4: Verify PR 0C.** Unit test payload sanitization + live `curl` / browser verification confirming `204` on `/api/e`, zero Cloud Run logs generated, and event visibility in GraphQL.

---

## AdSense Re-Review Gate (`2027-01-06` to `2027-01-12`)

- [ ] Verify all `9` pre-Dec-7 URLs show `lastCrawlTime >= 2026-12-07` in GSC URL Inspection.
- [ ] Verify all `4` dynamic routes (`/numerologie/calea-vietii`, `/numerologie/compatibilitate`, `/bioritm/critice`, `/mesaj-zilnic`) show valid `userCanonical`.
- [ ] Confirm `https://www.spirithub.ro/ads.txt` returns `200` and Stage 0 is deployed cleanly on Cloud Run.
- [ ] Click `Request review` in AdSense (`pub-8681888147711861`), keeping `Auto ads: Off`. Activate manual slots (`NEXT_PUBLIC_ADSENSE_SLOT_RESULT_INLINE`, `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_FOOTER`) only after status flips to `Ready`.

---

## Stage 1. Romanian Intent Alignment, Retention & WhatsApp Viral Loop (Weeks 2–5, Post-AdSense `Ready`)

### PR 1A. Align `Cifra Destinului` Intent & Focused SSR Depth

- [ ] Keep indexed slug `/numerologie/calea-vietii` intact; align title, H1, intro, and FAQ around **`Cifra Destinului (Calea Vieții)`** (birth-date calculation).
- [ ] Clarify `/numerologie/nume-destin` as **`Numărul Destinului din Nume (Expresie)`** with a concise 2-line Romanian explanation of the local naming convention.
- [ ] Move explanatory cards out of `"use client"` in `app/numerologie/compatibilitate/client.tsx` (lines 95–138) into `page.tsx`, and bring core calculators to `700–1,000` crisp, zero-fluff SSR words (worked examples + summary tables, keeping calculator above the fold on `375px` mobile).
- [ ] Trim `/numerologie/an-personal` meta description from `168` chars to `≤155` chars.
- [ ] Configure brief `5–15m` Cloudflare edge caching on `404` probes to cut bot-404 Cloud Run wakeups (`17.7%` of requests).

### PR 1B. Zero-Account `"Profilul Meu"` (`localStorage`) & Date Persistence

- [ ] Add opt-in 1-tap local profile persistence (`"Salvează local pe acest dispozitiv, fără cont"`) supporting self + partner/family profiles that auto-prefill across calculators.
- [ ] Fix `app/bioritm/client.tsx` (lines 253–296) dropping `birthDate` when linking to `/bioritm/critice`, `/numerologie/calea-vietii`, and `/numerologie/an-personal`.
- [ ] Update privacy wording on `app/page.tsx` and `app/confidentialitate/page.tsx` in the same PR (*"salvat exclusiv local în browserul tău, fără cont și fără transmitere către server"*).

### PR 1C. WhatsApp 2-Player Challenge, Inline Share Cards & `.ics` Return Loop

- [ ] Add 1-tap **`Trimite pe WhatsApp`** (`wa.me/?text=...`) 2-player challenge on `/bioritm`, `/numerologie/calea-vietii`, and `/numerologie/compatibilitate` (`?p1=...&ref=wa`, omitting birth year from preview text) so Person B enters only their date and immediately sees pair compatibility.
- [ ] Surface two direct 1-tap controls (`Trimite pe WhatsApp` + `Card pentru Story`) with compact preview. Any new OG endpoints (`/api/og/an-personal/[1..9]`, `/api/og/bioritm/[archetype]`) must use **finite keys only**.
- [ ] Add pure client-side 1-tap **`.ics` calendar export** on `/bioritm` and `/bioritm/critice` (*"Adaugă zilele critice ale lunii în Calendar"*) linking back to `https://www.spirithub.ro/bioritm?date=...`.
- [ ] Once AdSense is `Ready`, set `NEXT_PUBLIC_ADSENSE_SLOT_RESULT_INLINE` and `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_FOOTER` in Cloud Run build args (`Auto ads: Off`).

---

## Stage 2. The 3 Category-Killer Flagships (Months 2–4)

Target: grow cleanly from `45` → `~85–95` indexed URLs.

- [ ] **PR 2A (`/numerologie/profil-complet` — "Profil Numerologic Complet / Harta ta"):** Single input (`data nașterii` + optional `nume`) renders a unified personal dashboard reusing `lib/` (`Cifra Destinului`, `Numărul Expresiei`, `An Personal 2027`, `Bioritm azi + următoarea zi critică`, plus `Numărul Sufletului`, `Personalitate`, `Datorii Karmice 13/14/16/19`, `Luna și Ziua Personală`). Add 1-click jump from `/bioritm`, personalize `/` for returning saved profiles without touching `/bioritm` SEO ownership, and mount an honest post-result waitlist CTA (*"Vrei raportul complet extins PDF (59–89 lei)? Anunță-mă la lansare"*).
- [ ] **PR 2B (`/numerologie/patratul-lui-pitagora`):** Deterministic 3×3 Pythagoras Matrix + arrows/lines + shareable `?date=` URL + clean mobile layout beating `zodiacool.ro`, plugged into `/numerologie/profil-complet`.
- [ ] **PR 2C (`/numerologie/matricea-destinului` + `22` Arcana pages):** `<100 KB` JS interactive SVG octagon + `"Evidențiază în diagramă"` + 100% free `Pe plus / Pe minus / Resurse / Dificultăți / Aplicare` accordions + finite-key `1080×1920` Story PNG export (`/api/og/matrice/[1..22]`) + `22` static reference pages (`/numerologie/matricea-destinului/[arcana]`).

---

## Stage 3. Earned Expansion & `$0` Authority Engine (Months 4–6)

Gated on Stage 2 indexing cleanly and AdSense `Ready`.

- [ ] **PR 3A (`45` Core Numerology Compatibility Pairs):** Unordered `1..9` pair pages (`/numerologie/compatibilitate/[a]-si-[b]`) with distinct Romanian prose, rhythm friction analysis, and 3 respectful conversation prompts (zero partner-mind predictions).
- [ ] **PR 3B (Optional `24` Mirror Hours):** `/numerologie/ore-oglinda/[hh-mm]` only if Stage 2 and PR 3A index at `100%` with rising GSC clicks.
- [ ] **`$0` Authority & Brand-Search Engine:** Creator-ready `1080×1920` Story/TikTok PNG cards for micro Romanian numerology creators, 1–2 Romanian Digital PR data stories per year (INS top baby names Destiny Number study, `An Personal 2028` press sheet), and automated test-verified methodology transparency.

---

## KPI Ladder & Monetization Pivot Gate

| Milestone | Curated URLs | GSC Clicks / 28d | Real RO Visits / mo | Gate |
| --- | ---: | ---: | ---: | --- |
| **Today (`2026-12-23`)** | `45` | `151` | `~150–300` (excl. foreign bots) | Hold AdSense to `Jan 6–12` |
| **Day 30 (Stage 0+1)** | `45–50` | `300–500` | `~450–800` | AdSense `Ready`, telemetry live, `Cifra Destinului` aligned |
| **Day 90 (Stage 2)** | `~80–95` | `800–2,000` | `~1,200–3,000` | 3 flagships live, `>2.0` p/v, tracked WhatsApp shares |
| **Day 180 (Stage 3)** | `~125–155` | `2,500–6,000` | `~3,500–9,000` | `45` compat pairs live, `5–10` `.ro` ref domains, `>15%` return rate |
| **Day 365 (Compounding)** | `~150–200` | `6,000–20,000` | `~10,000–30,000` (upside `35K–80K`) | Category #1 in RO deterministic self-discovery utilities |

**PFA + Paid-Report Pivot Trigger:** Evaluate PFA registration (~€30–€60 ONRC) and launching the instant `Harta ta acum` PDF (`59 / 89 / 129 lei`, anchored below `zodiacool.ro`'s `130 lei` PDF) once: (1) organic RO traffic hits `≥3,000` visits/month (`≥1,500/month` on core numerology/matrices), (2) observed AdSense RPM confirms `<$1.00`, and (3) the honest waitlist reaches `≥100` RO high-intent signups at `≥2%–3%` CTR. Once `10` stranger payments validate demand under a PFA, demote display ads off calculator result screens.
