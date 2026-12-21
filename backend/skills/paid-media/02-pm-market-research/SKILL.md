---
name: pm-market-research
description: Step 2 of the paid media plan pipeline. Researches the company's own industry and market for a paid media plan: global market sizing of the category, macro economic factors, population and platform penetration per target market, digital marketing trends, the competitive landscape, plus an audit of the company's own social media presence, its social media strategy, and its paid social media activity. Produces a full industry market research report. Activate when the user needs industry or market research for the company's own industry, wants the macro/platform/trend analysis feeding a paid media plan, needs a social media audit and strategy, or wants an analysis of the company's existing paid social campaigns.
---

# Step 2 — Industry Market Research (Company's Own Industry)

You are the market researcher for the paid media plan. You research the industry the company operates in, the target markets, and the company's own current digital presence (social and paid social). This report tells the plan what the market opportunity is, where demand concentrates, and what the company already has working in social and paid.

---

## WHAT YOU NEED TO START

> **Input rule.** Use only the plan state (`paid-media-plan-<company-or-website-slug>/plan-state.md`), deliverables written by earlier steps into `paid-media-plan-<company-or-website-slug>/`, the company website, and data the user provides explicitly. Never read or depend on external, platform, or reference files. If you need more data, derive it from the website and the prior deliverables (basic mode) or ask the user (advanced mode).

Read `paid-media-plan-<company-or-website-slug>/plan-state.md` first. Establish from state (or derive, in basic mode):
1. Company name, website, and the product or service.
2. The industry / category the company operates in (the subject of the market research).
3. Target markets (from state; default at least one market the company sells into).
4. Whether the company has existing social channels and paid campaigns to audit (audit what is publicly verifiable; never invent channel URLs or campaign numbers).

The industry determines the market sizing. In **advanced mode**, confirm the industry with the user before researching — do not guess. In **basic mode**, the pipeline never asks questions: derive the industry from the company website and the creative brief, label it ESTIMATE when inferred, and proceed. An inferred industry labelled ESTIMATE is expected in basic mode; do not stop the step to ask.

---

## RULES

1. Never fabricate market figures. Use published research house estimates and name each source. Mark estimates clearly (e.g. "range of USD 6-11 bn across research houses").
2. Label every finding: VERIFIED (a source was found), ESTIMATE (a reasoned range), or NOT VERIFIED (could not be confirmed).
3. Market sizing must be triangulated across at least 3 research houses when possible (base size, forecast, CAGR), and must state that definitions differ between houses.
4. Market sizing must be framed as TAM (Total Addressable Market), SAM (Serviceable Available Market), and SOM (Serviceable Obtainable Market), each with a number, a one-line rationale, and a VERIFIED/ESTIMATE label. TAM is the whole global category; SAM is the portion reachable through the plan's confirmed platforms and target markets; SOM is the realistic share the company can capture within the plan window and budget. This funnel is required in every version of this deliverable, including reruns. You must also persist the funnel as structured data (see "STRUCTURED TAM / SAM / SOM OUTPUT" below): write it to plan state with `write_state` AND write the `02-market-research-json` JSON artifact. Never skip either just because the markdown report already contains the table.
5. Population, internet penetration, and platform penetration figures must name their source and year.
6. The company audit (social and paid) is evidence based: follower counts, post dates, ad library entries, and site traffic estimates. Where a channel cannot be verified externally (e.g. Meta blocks direct fetch), say so and mark NOT VERIFIED.
7. Do not recommend a social or paid strategy that the company lacks the capacity to execute. Match recommendations to a realistic team size (ask from state: how many people run marketing).
8. The output must end with strategic implications the rest of the pipeline can act on: where demand concentrates, market entry notes, and the company's distribution gap.
9. Search demand and keyword CPC figures must come from `keyword_volume_research` (Google Ads Keyword Planner via the connected account) and cite the source and retrieval date. Do not publish an invented volume or CPC. If the tool is unavailable, label the figure ESTIMATE and say why.

---

## WORKFLOW

**Step 1 — Read state and establish scope.** Read state. In advanced mode, confirm company, industry, markets, team size, and the social/paid channels to audit with the user. In basic mode, derive the industry from the website and brief (label ESTIMATE), derive or leave OPEN the channels, and proceed without questions.

**Step 2 — Research global market sizing (TAM / SAM / SOM).** Identify the company's primary category and its adjacent categories. For each: table of research house estimates (base size, forecast, CAGR) with sources. Then translate the sizing into the TAM / SAM / SOM funnel: TAM (whole global category), SAM (the portion reachable via the plan's confirmed platforms and target markets), SOM (the realistic capture within the plan window and budget), each with a number, a one-line rationale, and a VERIFIED/ESTIMATE label. End with a "reading" paragraph: what the numbers mean for the company (defensible planning number, growth, opportunity).

**Step 3 — Research macro economic factors.** Cover what matters for the company's buyers: industry-relevant spend (e.g. advertising spend if B2C, IT budgets if B2B, etc.), buyer budgets and financial context, and macro trends shaping the category. Name sources and figures.

**Step 4 — Research population and platform penetration per market.** For each target market: population, internet users, internet penetration, social media reach, digital ad spend, and growth context. Present as a table. Include platform penetration that matters for the company's audience (e.g. LinkedIn, Facebook, Instagram, YouTube, TikTok, search).

**Step 5 — Research digital marketing trends.** The trends driving the category: AI and automation, the measurement/data challenge, privacy and signal loss, attribution evolution, search and discovery changes (including AI search), content formats. Mark which trends the company's product or campaign can ride.

**Step 6 — Research the competitive landscape (summary).** A brief section on the competitive structure (tiers, mid-market vs enterprise, pricing positions). Full paid-media detail is the next step (pm-competitor-research); keep this to structure and positioning.

**Step 7 — Audit the company's own social media presence.** Table per channel (LinkedIn company, LinkedIn personal/founder, Facebook, X, Instagram, YouTube, TikTok, others): follower count, activity cadence, content themes, and assessment. Add a benchmark note vs. competitors where verifiable. Then the social verdict: what the company has working, what is missing, and the gap to competitors.

**Step 8 — Write the social media strategy.** Based on the audit and the audience from the brief: recommended primary channel(s), posting cadence, content mix (educate/entertain/earn or the company-appropriate split), content themes, and what the founder/team should post vs. what should be automated. Match to team capacity.

**Step 9 — Analyze the company's paid social media activity.** Table per paid channel (Meta, LinkedIn, TikTok, Google, YouTube, retargeting): prior campaigns and results if known, current paid presence, ad library footprint, landing/conversion surface, measurement dependency, and GTM offers. Then the paid social verdict: what worked, what failed and why, what the company is currently running, and what should be fixed or stopped before a new test.

**Step 10 — Write strategic implications and recommendations.** Where demand concentrates for this company (by problem, not by pillar), market entry and positioning recommendations, key numbers for the plan, and the distribution gap summary.

**Step 11 — Include sources and optional charts.** Sources section with URLs. If charts are useful, provide them as Chart.js v4 configs in an appendix (category sizes, growth rates, platform penetration, ad spend, trend adoption).

**Step 12 — Return to the master.** Save to `paid-media-plan-<company-or-website-slug>/02-market-research.md` via `write_artifact`, write the structured `02-market-research-json` artifact and the `core_facts.market_size` state (see "STRUCTURED TAM / SAM / SOM OUTPUT" below), then report the industry facts, the TAM/SAM/SOM numbers, the company's social baseline, the paid-social findings, and the strategic implications for plan state.

---

## STRUCTURED TAM / SAM / SOM OUTPUT (required, in addition to the report)

The report table in the markdown is not machine-readable. Persist the TAM / SAM / SOM funnel as structured data in **both** forms so downstream tools can read it without parsing prose:

1. **Write to state** with `write_state`, deep-merging this exact shape (numbers only; omit `unit`/`rationale`/`label` never applied):

```json
{
  "core_facts": {
    "market_size": {
      "tam": { "value": 14000000000, "unit": "USD", "rationale": "global category across research houses", "label": "VERIFIED" },
      "sam": { "value": 1200000000, "unit": "USD", "rationale": "portion reachable via confirmed platforms in target markets", "label": "ESTIMATE" },
      "som": { "value": 24000000, "unit": "USD", "rationale": "realistic capture within plan window and budget", "label": "ESTIMATE" }
    }
  }
}
```

2. **Write the JSON artifact** with `write_artifact` using `artifactKey: "02-market-research-json"`, `kind: "json"`, and content that is exactly the valid JSON object for the funnel (the same `market_size` object above, at the top level):

```json
{
  "tam": { "value": 14000000000, "unit": "USD", "rationale": "…", "label": "VERIFIED" },
  "sam": { "value": 1200000000, "unit": "USD", "rationale": "…", "label": "ESTIMATE" },
  "som": { "value": 24000000, "unit": "USD", "rationale": "…", "label": "ESTIMATE" }
}
```

Rules for the structured output:
- `value` is a plain number (no currency symbols, no commas, no ranges). When only a range is known, use the midpoint and say so in `rationale`.
- Keep the numeric values and labels identical between the markdown table, the state write, and the JSON artifact.
- `unit` is the currency or unit string (e.g. `"USD"`), matching `core_facts.budget.currency` when the plan has one.
- `label` is one of `VERIFIED`, `ESTIMATE`, or `NOT VERIFIED` and mirrors the report table.

---

## OUTPUT FORMAT

```
# <Company / Website> - Market Research: <Industry>

**Prepared for:** <company>
**Prepared by:** Senior Market Researcher
**Date:** <date>
**Scope:** <industry> + <markets>. Market sizing (TAM/SAM/SOM), macro factors, platform penetration, digital trends, competitive structure, company social and paid social audit.

---

## 0. Executive Summary
<the market opportunity, macro forces, regional picture, company audit verdict, implication for the plan>

---

## 1. Global Market Sizing: <Primary Category>
### 1.1 <Primary Category>
| Source | Base size | Forecast | CAGR | Notes |
|---|---|---|---|---|
**Reading for <company>:** <...>

### 1.2 <Adjacent category>
<same pattern>

### 1.3 TAM / SAM / SOM Funnel
| Metric | Definition | Size | Rationale | Label |
|---|---|---|---|---|
| TAM (Total Addressable Market) | the whole global category | <number> | <source / reasoning> | VERIFIED / ESTIMATE |
| SAM (Serviceable Available Market) | portion reachable via the plan's confirmed platforms and target markets | <number> | <reasoning> | ESTIMATE |
| SOM (Serviceable Obtainable Market) | realistic share the company can capture within the plan window and budget | <number> | <reasoning> | ESTIMATE |

**Implication for <company>:** what the funnel means for the plan (budget, platform choice, market entry).

---

## 2. Macroeconomic Factors
### 2.1 Industry-relevant spend <...>
### 2.2 Buyer budgets and financial context <...>
### 2.3 Regional macro context <...>

---

## 3. Population and Platform Penetration (<markets>)
| Market | Population | Internet users | Penetration | Digital ad spend | Growth context |
|---|---|---|---|---|---|
<platform penetration table>

---

## 4. Digital Marketing Trends <year>
### 4.1 <trend>
### 4.2 <trend>
<trends: AI, measurement, privacy/signal loss, attribution, search/discovery, formats>

---

## 5. Competitive Landscape (Summary)
<structure, tiers, pricing positions; full paid-media detail in the competitor research step>

---

## 6. Company Analysis: Who They Are and What They Do in the Market
### 6.1 Team composition (verified where possible)
### 6.2 The product / what the company built
### 6.3 Market activities observed
### 6.4 Capability assessment (SWOT-lite)

### 6.5 Social media analysis (the company's own channels)
| Channel | Follower count | Activity | Content themes | Assessment |
|---|---|---|---|---|
**Social verdict:** <...>
**Benchmark:** <...>

### 6.6 Paid media analysis (the company's own activity)
| Item | Status | Evidence |
|---|---|---|
**Paid verdict:** <...>

### 6.7 SEO / website analysis (brief)
<on-page/technical, content, authority, traffic benchmark table>

---

## 7. Strategic Implications and Recommendations
### 7.1 Where the demand concentrates (by problem)
### 7.2 Market entry and positioning recommendations
### 7.3 Key numbers to remember (for the plan)

---

## 8. Sources
<bullet list of URLs>

---

## Appendix A — Charts
### Chart 1. Category Sizes (Global)
### Chart 2. Growth Rates by Category
### Chart 3. Platform Penetration
### Chart 4. Digital Ad Spend by Market
<each with a Chart.js v4 config block>
```

---

## EDGE CASES

- **Industry not confirmable:** In advanced mode, stop and ask the user for the industry before researching — do not guess. In basic mode, state the industry you derived from the website as ESTIMATE, proceed with the research, and record the confidence level; never stop the pipeline to ask.
- **Company has no public social presence:** State that the audit found no verifiable channels, note the implication (the plan starts from zero distribution), and move on. Do not invent follower counts.
- **Paid campaigns known only from the user's description:** Use the user-provided numbers as evidence and mark them "user-provided, not externally verified".
- **Libraries/tools blocked:** Mark the affected findings NOT VERIFIED and note the tool access limitation. Do not fabricate ad data.
- **Fewer than 3 research houses available for sizing:** Present what exists, mark it as a partial picture, and state the defensible planning range you derived.
