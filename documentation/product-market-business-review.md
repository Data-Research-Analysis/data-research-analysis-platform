# Data Research Analysis (DRA) — Product, Market, Competitor & Business-Model Review

**Prepared:** 2026-12-01
**Status:** Research baseline. Supersedes the removed October 2026 review and the older `competitive-analysis.md`.
**Method:** Internal product review from the codebase, `FEATURES.md`, the architecture docs, the Plan Studio skill packs, the seeders/tier model, and the marketing pages — cross-checked against external market, competitor, and pricing research dated Oct–Nov 2026. External claims carry an "as of" date and a source; internal claims cite the file that is authoritative.

> **How to read this document.** DRA is code-first: where a marketing page or an older doc disagrees with the code, the code wins. Where this review contradicts a shipped behaviour, treat this review as wrong and fix it. Pricing/allowance numbers below are taken from the runtime source of truth (`backend/src/seeders/06-20260108-SubscriptionTierSeeder.ts`, `frontend/constants/pricing.ts`) unless stated otherwise.

---

## 1. Executive summary

DRA is a multi-tenant SaaS that combines two products under one login:

1. **Plan Studio** — an 18-step agentic AI paid-media planner. Point it at a website (or give it a full brief) and it researches the market and competitors, drafts a channel-by-channel budget, ad copy, creatives, landing pages, a media plan, a tracking plan, a setup checklist, a results review, and a client-ready XLSX/PPTX deliverable pack.
2. **A marketing-intelligence stack** — connectors, a visual/AI data modeler with medallion layers, dashboards, reports, AI insights, anomaly detection, budget optimisation, funnels, and six attribution models — that turns the plan into plan-vs-actuals and revenue proof.

The commercial model is a **credit-based SaaS** (one product, no feature gates, unlimited seats, credits pooled at the organisation level) billed through Paddle as merchant of record. Every capability is available on every plan; plans differ only by monthly credit volume (and, on Enterprise, contract terms).

**Position:** an affordable, self-serve "Plan → Prove" workspace for digital agencies and in-house marketing teams, sitting between (a) marketing-data connectors/reporters and (b) enterprise media-planning/measurement platforms — at a price point roughly an order of magnitude below the enterprise tools.

**Biggest strengths:** the closed plan-to-actuals loop; a deep, under-marketed data/attribution/quality moat; a fully productised PLG funnel (guest plan → free → paid); and a usage-cost-aware credit model with per-call AI metering already built.

**Biggest risks:** category noise from well-funded connector incumbents and a fast-moving "agentic media planning" wave; a large measurement/forecasting gap vs attribution/MMM specialists; thin calibration data behind headline credit prices; dependency on a single AI model that is being deprecated on the document date; and enterprise-readiness gaps (no SOC 2, no warehouse connectors, three connectors still production-gated).

---

## 2. Product map

Sources: `FEATURES.md` (feature inventory), `documentation/comprehensive-architecture-documentation.md` (scale), `documentation/use-cases/USE-CASES-MASTER.md` (actors/use cases), `backend/skills/paid-media/` (pipeline).

### 2.1 Plan Studio (flagship)

- **Modes:** Basic (website → AI plan, no follow-up questions) and Advanced (full client briefing: industry, product, competitors, channels, team size, build mode, autonomy, notes). Both available on every plan.
- **Guest funnel:** a no-signup, 24-hour guest plan from a website field; runs steps 0–11 (through the media plan) then locks before tracking setup / campaign-build guide / client-deck export; unmetered; claimed into a new free account on registration (`GUEST_MAX_STEP_NUMBER = 11` in `backend/src/constants/planSteps.ts`, mirrored by `GUEST_FREE_STEPS = 11` in the guest plan page).
- **18-step pipeline (0–17)** with **5 human gates**: intake → creative brief → market research → competitor research → company paid audit → audience analysis → keyword research → ad copy → creatives → landing-page copy → landing-page implementation → media plan → tracking setup → campaign-build guide → setup checklist → results review → client presentation deck → plan index.
- **Execution:** durable `PlanExecutionEngine` (one step per iteration, stale-step healing, gate pausing/auto-approval in basic mode), plan chat (streaming), start/pause/resume/retry/skip, live progress.
- **Deliverables:** versioned artifacts (markdown/JSON/CSV/HTML), XLSX media plan and setup checklist, PPTX client deck, ZIP plan-pack export.
- **Launch & loop:** publish a plan and optionally create draft campaigns per platform; write north-star targets into campaign tracking; sync platform results back; align one plan as the project's current plan; learn benchmarks from outcomes.
- **Platforms:** Google Search, Google Display, Meta Ads, LinkedIn Ads.
- **Skill packs:** 18 `backend/skills/paid-media/` packs plus shared orchestrator/guardrails, an 11-tool registry (web search/fetch, state/artifact I/O, ask-user, marketing metrics, connected accounts, benchmarks, sandboxed XLSX/PPTX scripts).

### 2.2 Marketing-intelligence stack

- **Overview & KPIs:** ROAS, CPA, CPL, CTR, CPC, conversion rate with sparklines; prior-period deltas; channel comparison; top campaigns; AI alerts; budget optimiser (max ROAS / max conversions / min CPA, with daily pacing and a 5% channel floor / 40% cap).
- **Campaigns:** performance table, drill-down (ad group, device, geo, placement), settings, and a targets panel (CTR/CPC/CPA/CPL/ROAS/budgets/flight dates/currency) that target-aware alerts measure against.
- **Attribution & funnels:** funnel builder with UTM stage rules; funnel analysis (conversion, drop-off, channel breakdown, time-between-stages); six models — first-touch, last-touch, linear, time-decay (7-day half-life), position-based (U-shaped), data-driven (Shapley); side-by-side model comparison; UTM setup guide + URL tester.
- **AI insights & reporting:** streaming insight generation over Socket.IO, follow-up chat, saved insight reports, publish-to-dashboard widgets, cross-source insights; report library (draft/published/templates), AI report generation, report builder (KPI rows, AI sections, text, tables, embedded dashboards), public share links with 7/30/90-day expiry.
- **Dashboards:** drag-and-drop builder, 12 chart types, chart auto-configuration, AI-insight widgets with per-widget date ranges and natural-language regeneration, PNG export, public dashboards with organisation branding, and four auto-generated dashboards.

### 2.3 Connectors

- **Marketing/advertising (originally "attribution channels"):** Google Ads (v25, MCC, 11 report types), GA4 (6 presets), Google Ad Manager (6 code-level report types; 5 advertised), Meta Ads (v25, 10 sync types), LinkedIn Ads (`[-]` production-gated), HubSpot (`[-]` gated), Klaviyo (`[-]` gated), plus manual Offline Campaign Data.
- **Engineering (all plans):** PostgreSQL, MySQL, MariaDB (live query); MongoDB (import, aggregation-pipeline editor); Excel/CSV (multi-file/sheet, type inference, socket progress); PDF with OCR (Ghostscript + AWS Textract).
- **Plumbing:** smart connection wizard, quick-start templates (Multi-Channel Ads, Ads + CRM, E-commerce, Lead Gen), schema auto-detection, KPI/dimension classification, auto-onboarding (models + dashboards created on connect), scheduled sync, sync history, real-time sync events, AES-256-GCM encrypted credentials, OAuth token refresh.

### 2.4 Data modeling & governance (the "hidden" BI layer)

- Visual model builder (joins, calculated columns, aggregates, filters, GROUP BY), SQL + data preview, cross-source federated models, AI join suggestions with a join catalogue, medallion layers (`raw_data`/`clean_data`/`business_ready`) with a guided walkthrough.
- Model composition & lineage graph, layer-flow warnings, model health (`healthy/warning/blocked`) with issue codes and a nightly re-analysis job, manual/auto/cascade refresh with atomic table swap.
- Data quality (weighted completeness 35% / validity 30% / uniqueness 20% / consistency 15%), IQR outliers, AI remediation SQL with dry-run savepoint, SQL safety (DDL blocked, SELECT-only AI SQL with allow-listing).

### 2.5 Growth, commerce & platform infrastructure

- **Growth stack:** 7 SEO problem pages, homepage sections, guest-plan CTA, articles CMS with version history, article digests, lead magnets with page placements and auto-popup, gated downloads (1-hour tokens), resources library.
- **Email:** email funnels (download/blog-subscribe/register/upgrade triggers; 5 seeded funnels), ordered steps with delays, broadcasts, BullMQ delivery with retries, open/click tracking, unsubscribe, queue monitoring.
- **Commerce:** Paddle checkout overlay + portal, HMAC-verified idempotent webhooks, credit wallet + immutable ledger (reserve/settle/release), credit packs, Pro-only auto-recharge with explicit consent, hard monthly workspace spend cap, per-member monthly limits, 20%/10% low-balance alerts, grace periods/dunning, promo codes, upgrade/downgrade/cancel.
- **Tenancy/identity:** org → workspace → project hierarchy; platform/org/workspace/project roles; SAML 2.0 SSO with JIT provisioning, domain verification, enforcement, SLO; JWT + reCAPTCHA; admin suite (users, orgs, plans/credits, AI usage, backups, platform settings, sitemap, job management).
- **Security/ops:** AES-256-GCM at rest, 9 rate limiters, SQL validation, consent-mode-v2 regional cookie consent, GDPR deletion/anonymisation, scheduled `pg_dump` backups + restore, structured logging, health dashboards.
- **Scale (as of the architecture doc, 2026-10-22):** backend 81 route files / 45 processors / 122 services / 19 drivers / 77 entities / 137 migrations; frontend 129 pages / 218 components / 91 composables / 23 Pinia stores. Stack: Node 24, TypeScript 5.9 ESM, Express 4.21, Nuxt 3.17/Vue 3.5, PostgreSQL (TypeORM), Redis 7, Socket.IO, Google Gemini, Paddle, AWS S3/Textract.

---

## 3. Product assessment

### 3.1 Strengths

- **The plan→prove loop is genuinely differentiated.** Most tools either plan channels or measure them; few research a business, produce a channel-by-channel plan with creative deliverables, then persist north-star targets into live campaign tracking for plan-vs-actuals and outcome learning. This is DRA's defensible story.
- **A deep moat is real but under-sold.** Data modeling, lineage, health, quality scoring, cross-source joins, and six attribution models are capabilities most AI-plan competitors do not have at all. Today they are barely surfaced in the marketing narrative.
- **The funnel is fully productised.** Guest 24-hour plan → register-to-keep → free credits → Pro credits → packs/auto-recharge is built end-to-end, with email funnels, lead magnets, SEO pages, structured data, and conversion events already in place.
- **Operational maturity beyond stage.** Per-call AI metering and cost tracking, credit ledger reconciliation, real-time enforcement, SSO, backups/restore, consent, and admin analytics are present in code — unusually complete for an early-stage product.
- **Usage-cost awareness is designed in.** Only successful runs consume credits; plan builds reserve/release; the legacy flat AI-cost ceiling was replaced by credit pricing, so heavy usage is metered rather than silently subsidised.

### 3.2 Gaps, inconsistencies and risks found (code/docs)

Resolved on 2026-12-01 (see the note at the end of this section):

1. **Free-credit documentation drift — fixed.** Several docs stated the Free monthly grant as 500 credits; the runtime source of truth is **600/month + a one-time 500 onboarding bonus** (`pricing.ts`, `06-20260108-SubscriptionTierSeeder.ts:38`; month one = 1,100, which drives the register page's "1,100 credits to start"). `FEATURES.md`, `comprehensive-architecture-documentation.md`, `architecture/05-billing-subscription.md`, and `credit-pricing-implementation-plan.md` were corrected to 600.
2. **GAM advertised vs. implemented mismatch — fixed.** The connector and `GET /report-types` endpoint now agree on the six implemented types (`revenue`, `geography`, `device`, `ad_unit`, `advertiser`, `time_series`); the stale `inventory`/`orders` entries were removed from the endpoint, the export UI, and the GAM docs.
3. **Connector gating vs. plan-stage promises — clarified.** LinkedIn/HubSpot/Klaviyo connectors remain production-gated, but this is independent of the plan builder, whose LinkedIn target produces DRA-side plan deliverables (draft campaigns and north-star targets) without the connector. `FEATURES.md` now states this explicitly.

Open (not inconsistencies, but product gaps/risks):

4. **Layer auto-detection is unreliable** for saved models (acknowledged in `FEATURES.md:196` and architecture/03) — fine as a guided feature, risky if sold as automatic governance.
5. **Forecasting gap.** The site promises "where to spend, how much," but pre-spend forecasting/scenario modelling is explicitly planned (`FEATURES.md:366`), not shipped. Competitors lead with this (see §5.3 and §6).
6. **Single-model dependency.** The product runs on `gemini-2.5-flash`, which Google **deprecated on 2026-12-01** (this document's date); requests are auto-routed to `gemini-3.5-flash-lite` at its rates, with breaking API changes (`aistudio.google.com/docs/models/gemini-2.5-flash`). This is a live migration item and a cost/quality risk, not a long-term one.
7. **Enterprise-readiness gaps.** No SOC 2 (`FEATURES.md:363`), no cloud warehouse connectors (Snowflake/BigQuery/Redshift/SQL Server, `FEATURES.md:362`), and the security doc lists known debt (permissive CORS, unsigned OAuth state, in-memory rate-limit stores, no RLS).

> **2026-12-01 fixes applied:** Free-grant figures corrected across four docs; GAM report-type surfaces aligned to the six implemented types (endpoint, export UI, integration-test expectations, and the GAM doc set); LinkedIn plan-target vs. connector gating clarified in `FEATURES.md`. The one unrelated pre-existing issue surfaced while verifying the GAM change — the GAM integration test file cannot load because its service/driver/processor mock paths are wrong — is noted but not fixed here, as it is a broader test-suite repair.

---

## 4. Market review

### 4.1 Category and sizing

DRA sells into the overlap of four adjacent software markets. Sized independently (2026 estimates vary by scope; treat ranges, not points):

| Market | 2026 size | Forecast | CAGR | Source (as of) |
|---|---|---|---|---|
| Marketing analytics software | ~$6.1–6.4B | $12.5B (2030) / $14.25B (2033) | ~13–17% | Grand View (Nov 2023); Coherent (Nov 2026) |
| Marketing performance management (MPM) | ~$2.97B | $5.92B (2031) | 14.78% | Mordor (2026) |
| Marketing resource management (MRM) | ~$6.31B | $16.28B (2034) | 12.57% | Fortune BI (Nov 2026) |
| Media planning software | ~$0.94B | $1.67B (2033) | 8.52% | WENKH (Jan 2026) |

US-specific marketing analytics is ~$5.9B in 2026 growing ~12.5% (Mordor). North America is the largest region (~37–42% share); APAC is the fastest-growing.

**Structural drivers** that favour DRA's thesis: the shift from intuition to data-anchored attribution; first-party-data strategies after cookie deprecation; CFO scrutiny of marketing spend; and AI agents that plan and optimise spend. **Structural headwinds:** the same markets are crowded and consolidating, and buyers increasingly want the *measurement* story (MMM/incrementality) that DRA does not yet lead with.

### 4.2 Target segments

- **Digital agencies (beachhead).** ~71k tracked agencies in North America and 200k+ globally; **87% have fewer than 50 FTEs** (Promethean Research, Apr–Aug 2026). US digital advertising agency revenue is ~$56.9B in 2026 (IBISWorld via Covio). The US "marketing agencies" market is ~$192.5B (Mordor, 2026). This is a large, fragmented, price-sensitive segment that matches DRA's per-client "Plan → Prove" positioning and its $49 entry point.
- **In-house marketing teams (expansion).** The `/for-in-house-teams` page targets the same plan→prove job for brand teams, where the buyer is the CMO/marketing lead. Budget context: marketing budgets plateaued at **7.8% of company revenue** in 2026, with **15.3% of budgets allocated to AI** — a "growth with less" mandate (Gartner 2026 CMO Spend Survey).
- **Not a fit (today):** enterprise marketing-operations teams needing governed multi-market data, warehouse-native modelling, or MMM — that is the Uptempo/Allocadia/Adverity/Funnel Measure buyer.

### 4.3 Trends shaping the category (and DRA's exposure)

- **Agentic marketing has arrived, but shallowly.** BCG's 2026 CMO survey (300 CMOs): 96% report significant AI transformation of the function, yet **42% still use GenAI only for discrete task-level assistance**, and only **8% run multi-agent autonomous campaigns**. Basis's 2026 survey (184 professionals): **51.1% of organisations now use AI agents (+155% YoY)**, used for reporting/analytics (72.3%), drafting briefs (56.4%), and **planning media (35.1%)**. Planning media is exactly DRA's lane — and it is the *least*-penetrated agentic use case, i.e. headroom.
- **Strategy is moving upstream; the unit of work is shifting from task to decision.** Gartner's 2026 read: "AI has to move upstream into decision support." DRA's 18-step planner with human gates is positioned for this, provided it shows its reasoning and closes the loop.
- **The measurement gap is the industry's stated pain — and DRA's biggest adjacency.** ~**25% of marketing budget** is estimated wasted on efforts that look productive but do not drive revenue (Demand Science, 750 leaders, Oct 2025); more than two-thirds of marketers estimate **≥11% wasted to optimisation lag**, and **91% believe platform-reported results are overstated** (Affinity Solutions Outcomes Council, Mar 2026); Smartly puts average waste near **20%**. Only **6.5%** of organisations evaluate AI investments against defined metrics (Basis 2026). DRA's plan-vs-actuals loop speaks directly to this — but the credible money is in MMM/incrementality, not just attribution.
- **Measurement methodology is shifting away from last-click.** ANA's 2026 read: last-click fell **45% → 23%**, MMM adoption reached **61%**, incrementality **32%**, and "triangulation" of methods rose **18% → 50%**. IAB finds 67–76% of buy-side teams use at least one advanced method, but only 39% use all three. DRA has multi-touch attribution and funnels; it has **no MMM or incrementality testing** — a positioning gap against Funnel Measure, Measured, and Cometly.
- **Privacy/cookieless is now table stakes, not differentiation.** Consent Mode v2 and first-party data are expected; DRA has both, which neutralises a former risk but is not a moat.

---

## 5. Competitive analysis

### 5.1 Competitive map (four rings)

**Ring 1 — Direct: AI media-plan / plan-and-measure tools.** New and fast-moving, mostly early-stage or enterprise. Examples verified in this research: **Basis Compass** (agentic brief→plan→activation, enterprise; Apr 2026), **Measured Media Plan Optimizer** (AI + causal MMM budget planning, enterprise), **Funnel Measure** (MMM/incrementality/budget optimisation on top of Funnel's data hub), plus self-serve entrants **MediaPlan** (mediaplan.ca, free / Pro CA$49/mo / BYO-key), **iPlanner** (brief→plan grid + client-template export), **Revenue Arc ArcPlanner** (self-serve plans + AI deck + projection modelling), **Orbit** (plan/launch/report with The Trade Desk activation), **Medusa** (getmedusa.ai, brief→plan→pacing), **Mediatropy MAT** (benchmark-driven plan generator). DRA's edge here is breadth of *connected* deliverables and the plan→campaign tracking loop; its gap is pre-spend forecasting and activation depth.

**Ring 2 — Marketing-data platforms / connectors.** Supermetrics, Funnel.io, Adverity, Whatagraph, Improvado, Fivetran, Twilio Segment. These are large, funded, and well-known; they **report and move data but do not plan**. DRA overlaps only on connectors + reporting, where it is far less deep — but its plan/attribution layer differentiates.

**Ring 3 — Measurement / attribution / MMM.** Measured, Cometly, plus category examples (Rockerbox, Northbeam, Triple Whale, Recast). Strong on spend-to-revenue and incrementality; they **plan little or nothing**. DRA's risk is being out-measured; its opportunity is being plan-first.

**Ring 4 — Enterprise MPM/MRM and BI suites.** Uptempo (Allocadia/BrandMaker/Hive9), Aprimo, Bionic, Analytic Partners, Ipsos MMA, and BI tools (Tableau, Power BI, Looker, Metabase). Deep governance and finance integration, enterprise-priced (~$25–30k/yr), long implementations. They don't serve a 5-person agency at $49/month.

### 5.2 Competitor pricing (verified, Oct–Nov 2026)

| Product | Category | Entry price | Top / notes |
|---|---|---|---|
| Supermetrics | Data connector/platform | from ~$39–44/mo (annual); ~$49–55 monthly | Growth ~$159–177/mo; Enterprise custom; 14-day trial. ARR ~$89.5M |
| Funnel.io | Data platform + Measure | from ~$200–300/mo (annual) | Business ~$600–800/mo; Enterprise custom; flexpoints meter usage; 30-day trial |
| Adverity | Data governance | custom quote only | ~$500/mo reported floor; demo only; no self-serve |
| Whatagraph | Agency reporting | from ~€699–999/mo (~$812+) | Prime custom; credits per connected account |
| Improvado | Enterprise data aggregation | MCP-only $100/mo; platform from ~$20k/yr | raised ~$33M |
| Fivetran / Twilio Segment | ELT / CDP | Free tier; usage-based | Fivetran meters monthly active rows; Segment Team ~$120/mo |
| Uptempo (incl. Allocadia) | Enterprise MPM/MRM | ~$25–30k/yr | modules/users/scope; months-long implementation |
| Bionic | Media planning/buying | from ~$125/mo | agency/enterprise tiers by media spend |
| MediaPlan (mediaplan.ca) | AI media planning | Free; Pro CA$49/mo | BYO-Anthropic-key local mode free |
| Measured, Basis Compass, iPlanner, ArcPlanner, Orbit, Medusa | AI planning/measurement | mostly enterprise/emerging | self-serve where available |

**DRA sits at the low end.** Pro entry is **$49/month** (5,000 credits), matching Supermetrics' monthly entry and mediaplan.ca's CAD price, and far below Funnel (~$300/mo annual) and the enterprise MPM tools. At the top, 100,000 credits is **$980/month** — still below the enterprise tier of most Ring 2/4 vendors but above the self-serve AI-planning tools.

### 5.3 DRA's competitive position

| Dimension | DRA today | Verdict |
|---|---|---|
| Plan builder breadth | 4 platforms (Google Search/Display, Meta, LinkedIn) | Narrower than multi-platform planners; deep per-platform (report-type granularity) |
| Plan→performance loop | Targets persisted → live campaigns → target-aware alerts → results sync → benchmarks | **Differentiator**; few rivals do both ends |
| Attribution/funnels | 6 models incl. Shapley + funnel builder | Strong vs plan tools; no MMM/incrementality vs measurement specialists |
| Analytics/reporting depth | Dashboards, AI insights, public reports, data quality, lineage | **Above** plan/connector rivals; below BI on chart breadth |
| Data connectors | Ads/GA4/GAM/Meta + SQL/NoSQL/Excel/PDF-OCR | Broad for the price; 3 connectors gated; no cloud warehouses |
| AI usage governance | Per-call metering, credit ledger, spend caps | **Rare and buyer-relevant**; a trust feature |
| Pricing model | Credit-based, no feature gates, unlimited seats | Modern, transparent; but credit value is partly provisional |
| Enterprise readiness | SSO done; **no SOC 2**; no RLS; CORS debt | SOC 2 is the remaining enterprise blocker |

**Net position.** DRA's most defensible line is: *the only workflow that builds the channel-by-channel plan, hands over creative and launch-ready deliverables, then tracks the actuals against that exact plan and reports it up — in one affordable, self-serve workspace.* It sits between plan-first tools (which measure shallowly) and measurement-first tools (which do not plan), and undercuts the enterprise planning/measurement platforms by roughly an order of magnitude.

**Primary threats:** (1) well-funded Ring 2 incumbents adding AI planning (Supermetrics Funnel Measure, Funnel.io's MMM); (2) enterprise agentic platforms (Basis, Measured) if they move down-market; (3) self-serve AI planners on price/simplicity (MediaPlan, ArcPlanner). **Biggest strategic gap:** pre-spend forecasting/scenario modelling — the literal promise behind "where to spend, how much."

---

## 6. Business-model review

### 6.1 Pricing model (current, source of truth)

One product; **no feature gates; unlimited seats; credits pooled at the organisation level.** Every capability (data models, dashboards, reports, AI insights, engineering connectors) is available on every plan.

| Plan | Price | Credits | Allowances |
|---|---|---|---|
| **Free** | $0 | **600/month** + one-time **500** onboarding bonus (month 1); no rollover | 50,000 data rows per model; cannot buy packs or use auto-recharge |
| **Pro** | 5,000–100,000 credits in 5,000 steps: **$9.80 / 1,000 monthly** (entry $49/mo at 5k, up to $980/mo at 100k) or **$7.90 / 1,000 annual-equivalent** ($94.80/1,000/yr; entry $39.50/mo → $474/yr at 5k) | monthly credits **roll over** | up to 5M rows/model (per seeder); packs + auto-recharge |
| **Enterprise** | custom contract | admin-managed allowance; rollover | unlimited rows; SSO/SLA |

- **Credit packs (Pro only):** 1,000 / $9, 5,000 / $40, 10,000 / $70 — **~$0.009/credit, never expire.**
- **Auto-recharge (Pro):** saved-card top-up at a user-set threshold (default 25% of monthly volume), explicit consent, off switch.
- **Spend controls:** hard monthly workspace spend cap, per-member monthly limits, 20%/10% low-balance alerts.
- **"Only successful runs charge":** failed/skipped AI calls consume 0; plan builds reserve → settle/release.
- **Per-action credit prices** (from `documentation/credit-pricing-implementation-plan.md`): 1 credit = **$0.01**. Calibrated so far: **plan build = 500** (was mispriced at 150), AI analysis = 10, join inference = 5, search grounding = 1; the rest are provisional (2–60) pending data. Banded actions (model analysis, attribution, AI report gen) scale with rows/events.

### 6.2 Unit economics

- **COGS is dominated by AI inference.** The plan-build P90 cost measured in calibration was **$1.64**, priced at 500 credits ($5.00 at the $0.01 reference; $4.90 at the Pro monthly rate of $9.80/1,000). That is roughly a **3–4× markup on observed P90 cost** — a healthy action-level gross margin of ~65% at the Pro rate.
- **Calibration data is thin.** The price set was derived from **5 days / 491 successful calls / 1 org / 1 model** (Oct 2026). The plan itself flags this and holds prices for 60–90 days. Until 2–3 months of data accumulate, the per-action table (and therefore margin) is an estimate, not a measurement.
- **AI-native margin context:** AI-native products typically run **50–60% gross margins** vs 80–90% for classic SaaS, with inference ~23% of revenue at scale (Bessemer via Credyt, Feb 2026). DRA's credit abstraction and markup rule target better than that baseline, but only if redemption and model-mix stay controlled.
- **Cash timing favours DRA.** Prepaid credits collect cash before inference spend, and unused/rolled-over credits improve contribution — but this is a timing benefit that evaporates at high redemption rates and must not be mistaken for margin.
- **Free tier is a marketing cost, not a loss leader by accident.** 600 credits ≈ one plan build plus light usage; the guest funnel is unmetered. The design intent (convert to paid on claim/first real usage) is sound, but free-credit leakage should be watched per cohort.

### 6.3 Go-to-market

- **Motion:** content/SEO-led product-led growth with an enterprise escape hatch. Assets in code: 7 SEO problem pages, homepage problem/ROI sections, structured data + `llms.txt`, sitemap manager, articles CMS + digests, lead-magnet PDFs with placement popups, and 5 seeded email funnels (onboarding/retention/cross-sell/nurture).
- **Funnel:** guest 24h plan (CTA on landing) → register-to-keep (claims plan, 500-credit build hold must fund) → Free credits → Pro credit volume → packs/auto-recharge → Enterprise inquiry.
- **Merchant of record:** Paddle handles VAT/tax/compliance and MoR risk — the right choice for a small team selling globally.
- **Positioning:** "Plan → Prove," "AI paid-media operating system for CMOs and marketing teams," with two segment pages (agencies, in-house).

### 6.4 Pricing-model risks

1. **Credit opacity.** Credited models fail when buyers cannot see what a credit buys or how it burns. DRA publishes a per-action table and shows balances/limits — good — but the table is partly provisional. Publish the calibrated numbers and a live usage log to keep trust.
2. **Model-cost pass-through risk.** A single AI provider price rise (or the `2.5 → 3.5` migration) lands directly on margin. Credits absorb this only if the credit-to-usage conversion can be rebalanced; keep the model layer swappable and re-run calibration monthly.
3. **High-redemption margin compression.** Rollover + heavy plan usage can push real cost toward the price. The 3–5× rule and row/event banding are the mitigations; monitor top consumers and per-org AI cost.
4. **Storage abuse in an un-gated model.** With features unlocked, rows/data allowance is the only storage guardrail (50k free, up to 5M Pro, unlimited Enterprise). Enforce server-side and watch top row consumers.
5. **Forecasting/expansion.** With plans differing only by credits, expansion depends on usage growth — which requires the product to *become* the daily workflow (measurement, not just planning). That argues for closing the forecasting/MMM gap.

---

## 7. Strategic recommendations

1. **Documentation drift — done (2026-12-01).** Free credits corrected to 600 (+500 onboarding) across the docs, and the GAM advertised-vs-implemented mismatch resolved by aligning all surfaces to the six implemented report types. Keep docs code-first so this does not recur.
2. **Ship pre-spend forecasting / scenario modelling.** It is the literal promise of "where to spend, how much," the flagship feature of the strongest Ring 1/3 rivals, and the most defensible use of the plan-outcome benchmarks DRA already collects.
3. **Close the measurement gap strategically.** Add MMM and/or incrementality testing (even as a benchmark-driven v1) so the platform can answer the CFO's "what would have happened anyway?" — not just multi-touch attribution.
4. **Publish and ratchet the credit table.** Show calibrated per-action costs, a live usage log, and clear rollover/expiry rules; re-run calibration monthly and hold prices 60–90 days. This is the single biggest trust lever in a credit model.
5. **De-risk the AI layer.** Complete the `gemini-2.5-flash` → `gemini-3.5-flash-lite` migration, make the model layer swappable, and stress-test margins at the new rates before any price change.
6. **Roll out the gated connectors.** The plan-promise/connector contradiction is resolved in the docs (plans do not require connectors), but shipping LinkedIn/HubSpot/Klaviyo for non-admins still unlocks the tracking half of the plan→prove loop.
7. **Pursue SOC 2 and warehouse connectors** only when enterprise pipeline justifies it — they are the remaining blockers to the Enterprise tier that anchors the pricing ladder.
8. **Surface the moat.** Data quality, lineage, cross-source joins, and six attribution models are competitive advantages that competitors lack; the marketing narrative should sell them, not hide them behind a "credits" story.
9. **Watch the agency funnel economics.** Track guest→claim→paid conversion and free-credit leakage per cohort; the beachhead segment is large (~71k NA agencies) but every firm is small and price-sensitive.

---

## 8. Sources & verification

**Internal (authoritative):** `FEATURES.md`; `documentation/architecture/*`; `documentation/comprehensive-architecture-documentation.md`; `documentation/use-cases/USE-CASES-MASTER.md`; `documentation/credit-pricing-implementation-plan.md`; `backend/src/seeders/06-20260108-SubscriptionTierSeeder.ts`; `frontend/constants/pricing.ts`; `frontend/pages/{index,agencies,for-in-house-teams,features}.vue`; `backend/skills/paid-media/`.

**External (as of the date shown):**
- Market sizing — Grand View Research (Nov 2023, updated Jul 2026); Coherent Market Insights (Nov 2026); Mordor Intelligence US marketing analytics & MPM (2026); Fortune Business Insights MRM (Nov 2026); WENKH media planning software (Jan 2026).
- Segments — Promethean Research 2026 Digital Agency Industry Report & North American Market Sizing (Apr–Aug 2026); IBISWorld digital advertising agencies via Covio (Jul 2026); Mordor US marketing agencies (2026).
- Trends — BCG CMO surveys (Jun/Nov 2026); Gartner 2026 CMO Spend Survey (May 2026); Basis AI & the Future of Marketing 2026 (Oct 2026); Infosys CMO Radar 2026; Salesforce/The Drum (Nov 2026).
- Waste/measurement — Demand Science "State of Performance Marketing" (Oct 2025); Affinity Solutions Outcomes Marketing Council "Measurement's Tipping Point" (May 2026) via ppc.land; Smartly 2026 Trends; ANA State of Marketing Measurement 2026 (Oct 2026); IAB State of Data (Feb 2026); eMarketer (Nov 2025).
- Competitor pricing — Supermetrics, Funnel.io, Adverity, Whatagraph, Improvado, Fivetran, Twilio Segment, Uptempo/Allocadia, Bionic, MediaPlan, Measured — vendor pricing pages and comparison articles checked Oct–Nov 2026.
- AI cost — Google Gemini API pricing for `gemini-2.5-flash` ($0.30/$2.50 per 1M tokens) and its 2026-12-01 deprecation/reroute (ai.google.dev, aistudio.google.com); pricing-model and margin references (Credyt, Jun 2026; Bessemer via Credyt, Feb 2026; Simon-Kucher, Oct 2026).

Counts, prices, and API versions in this review reflect the code and sources at 2026-12-01 and should be re-verified when they change.
