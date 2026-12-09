/**
 * Article silo taxonomy — the single source of truth for the navigation
 * architecture fix.
 *
 * Every published article is assigned to exactly one silo. The silo's `hub` is
 * the page the article's breadcrumb and up-link point to: an existing landing
 * page (e.g. /prove-marketing-roi) or a `/articles?category=` listing that acts
 * as the hub when no dedicated landing page exists.
 *
 * `anchor` is the exact-match anchor text used when linking an article up to
 * its hub (the phrase the hub targets).
 */

export interface ArticleSilo {
    /** URL-safe category key used in `/articles?category=` listings. */
    key: string;
    /** Human-readable silo name (category listing title). */
    label: string;
    /** Existing page or `/articles?category=` listing that is the silo hub. */
    hub: string;
    /** Exact-match anchor text for the up-link. */
    anchor: string;
    /** Short description shown on the category listing. */
    description: string;
    /** Published article slugs that belong to this silo. */
    slugs: string[];
}

export const ARTICLE_SILOS: ArticleSilo[] = [
    {
        key: 'agency',
        label: 'Agency & Client Reporting',
        hub: '/agencies',
        anchor: 'Agency & Client Reporting',
        description: 'Client reporting, transparency, and scaling an agency without a growing data team.',
        slugs: [
            'why-is-agency-client-reporting-still-so-painful-in-2026',
            'scaling-your-agency-how-to-handle-50-clients-with-a-2-person-data-team',
            'the-agency-transparency-portal-live-reporting-without-the-login-friction',
            'how-to-choose-a-results-driven-agency-without-the-performance-inflation',
            'how-to-tell-if-your-marketing-agency-is-faking-their-results',
            'why-creative-first-agencies-are-losing-to-data-first-competitors',
            'are-your-billable-hours-going-to-growth-or-maintenance',
            'how-much-is-your-ga-4-learning-curve-costing-your-agency',
            'how-to-build-a-client-dashboard-the-client-actually-trusts',
        ],
    },
    {
        key: 'roi',
        label: 'Marketing ROI & Finance',
        hub: '/prove-marketing-roi',
        anchor: 'Prove Marketing ROI',
        description: 'Proving marketing ROI to clients, CEOs, and CFOs with numbers that reconcile.',
        slugs: [
            'the-marketing-profit-and-loss-p-l-audit',
            'the-roi-of-an-intelligence-layer-over-your-current-tech-stack',
            'how-to-end-the-argument-between-your-marketing-channels-and-your-bank-account',
            'google-ad-manager-complexity-why-publisher-roi-is-hard-to-see',
            'why-most-ce-os-dont-trust-marketing-roi-reports-and-how-to-fix-it',
            'the-tangible-truth-unlocking-the-roi-of-data-analysis',
            'the-pdf-data-graveyard-turning-static-price-lists-into-live-roi-engines',
            'the-150-k-mistake-why-your-next-data-hire-wont-fix-your-marketing-strategy',
            'how-to-explain-the-ga-4-gap-to-your-ceo-and-reclaim-your-trust',
        ],
    },
    {
        key: 'ga4',
        label: 'GA4 & Analytics Platforms',
        hub: '/articles?category=ga4',
        anchor: 'GA4 & Analytics Platforms',
        description: 'GA4, Universal Analytics, and the analytics setup that slows marketing down.',
        slugs: [
            '5-signs-your-analytics-setup-is-preventing-you-from-scaling',
            'how-ai-bridges-the-gap-between-google-ads-and-ga-4',
            'the-trap-of-average-session-duration-in-a-privacy-first-world',
            'how-to-survive-the-ga-4-ui-without-losing-your-mind',
            'the-frustration-of-losing-universal-analytics-and-what-we-actually-lost',
            'why-custom-dimensions-are-the-death-of-marketing-agility',
            'the-ga-4-unassigned-traffic-nightmare-a-3-minute-modeling-fix',
            'the-exploration-tab-nightmare-why-simple-answers-are-so-hard-to-find',
            'why-ga-4-feels-like-it-was-built-for-engineers-not-humans',
            'why-your-google-ads-data-never-matches-your-ga-4-conversions',
            'why-ga-4-is-killing-your-strategy-and-how-to-reclaim-your-time',
        ],
    },
    {
        key: 'attribution',
        label: 'Attribution & Measurement',
        hub: '/connect-marketing-spend-to-revenue',
        anchor: 'Connect Marketing Spend to Revenue',
        description: 'Attribution, measurement, and connecting marketing spend to the revenue it drives.',
        slugs: [
            'how-to-get-real-time-attribution-without-a-50-k-month-setup',
            'the-attribution-crisis-why-you-cant-see-what-is-actually-working',
            'what-is-last-touch-attribution-and-why-it-fails-high-growth-brands',
            'attribution-parity-why-relying-on-last-touch-is-a-50-k-scale-mistake',
            'the-b-2-b-signal-loss-why-linked-in-leads-go-missing-in-your-crm',
            'the-risk-of-relying-on-a-single-platforms-internal-metrics',
            'the-facebook-black-box-why-meta-overclaims-success-by-30',
        ],
    },
    {
        key: 'reporting',
        label: 'Reporting, Dashboards & Metrics',
        hub: '/articles?category=reporting',
        anchor: 'Reporting, Dashboards & Metrics',
        description: 'Dashboards, reports, and metrics that tell the truth instead of pretty pictures.',
        slugs: [
            'how-to-build-a-ceo-ready-dashboard-that-updates-itself',
            'moving-from-dashboards-to-answers-the-next-evolution-of-mar-tech',
            'why-your-current-dashboards-are-just-pretty-pictures-and-how-to-find-the-truth',
            'why-your-marketing-reports-take-3-days-to-build',
            'why-you-need-a-data-scientist-just-to-see-yesterdays-revenue',
            'the-report-lag-why-you-are-making-decisions-on-48-hour-old-data',
            'why-standardized-reporting-is-a-recipe-for-mediocrity',
            'why-your-cmo-dashboard-is-actually-lying-to-you-and-what-to-do-about-it',
            'why-your-sessions-count-is-a-vanity-metric-that-hides-the-truth',
            'the-4-great-myths-of-marketing-analytics-what-is-false-about-your-metrics',
            'why-growth-teams-need-more-than-clicks-and-sessions',
            'quick-start-guide-get-your-first-marketing-report-in-5-minutes',
        ],
    },
    {
        key: 'data',
        label: 'MarTech, Data & Stack',
        hub: '/invisible-drain',
        anchor: 'Stop Data Drudgery',
        description: 'The marketing data stack, manual reporting, and the data drudgery that drains teams.',
        slugs: [
            'why-most-of-marketing-data-goes-completely-unused-and-how-to-fix-it',
            'what-is-an-ai-data-modeler-and-why-does-every-cmo-need-one',
            'the-rise-of-conversational-analytics-asking-your-data-questions-in-english',
            'the-architecture-of-a-modern-frictionless-marketing-stack',
            'why-your-next-hire-should-be-an-intelligence-platform',
            'how-ai-first-analytics-prevents-human-error-in-reporting',
            'the-shift-from-finding-data-to-knowing-your-numbers',
            'why-manual-spreadsheets-are-the-biggest-risk-to-your-data-integrity',
            'how-to-turn-raw-data-into-campaign-action-in-15-minutes',
            'why-natural-language-querying-is-the-future-of-the-marketing-office',
            'the-difference-between-bi-tools-tableau-looker-and-marketing-intelligence',
            'why-data-modeling-is-the-secret-to-high-scale-performance',
            'the-benefits-of-no-code-data-pipelines-for-marketing-teams',
            'how-to-automate-data-cleaning-without-writing-a-single-line-of-sql',
            'from-sql-to-english-why-you-do-not-need-a-data-engineer-to-scale',
            'the-certainty-score-how-to-prove-your-data-is-98-complete-before-reporting',
            'why-your-marketing-stack-is-making-your-team-slower-not-faster',
            'the-burden-of-manual-data-cleaning-a-marketing-teams-silent-killer',
            'the-technical-bottleneck-why-your-team-is-stuck-in-spreadsheets',
            'how-data-silos-are-killing-your-cross-channel-performance',
            'the-monday-morning-vlookup-tax-joining-google-ads-postgre-sql-in-60-s',
            'the-difference-between-big-data-and-actionable-data-and-why-your-cmo-doesnt-want-the-first-one',
            'why-your-creative-team-is-burnt-out-and-its-not-the-workload',
            'the-invisible-drain-is-your-marketing-team-losing-400-hours-a-year-to-data-drudgery',
            'how-can-a-cmo-target-reclaiming-10-hours-a-week-from-reporting-work',
            'is-your-marketing-team-becoming-a-tech-support-department',
            'how-the-2024-privacy-shifts-changed-marketing-forever-without-you-noticing',
            'the-data-deluge-turning-information-overload-into-business-insight',
            'beyond-spreadsheets-why-your-business-needs-a-dedicated-data-analysis-platform',
            'the-hidden-tax-on-manual-reporting-why-your-spreadsheets-are-costing-you-more-than-you-think',
        ],
    },
    {
        key: 'planning',
        label: 'Paid Media Planning',
        hub: '/features',
        anchor: 'Paid Media Planning',
        description: 'Channel-by-channel paid media planning, budgets, and targets before a dollar is spent.',
        slugs: [],
    },
    {
        key: 'company',
        label: 'Company & News',
        hub: '/about',
        anchor: 'About',
        description: 'News and announcements from Data Research Analysis.',
        slugs: [
            'data-research-analysis-joins-the-peach-score-accelerator',
        ],
    },
];

/** Silos that surface as `/articles?category=` listings in the category filter. */
export const ARTICLE_LISTING_SILOS: ArticleSilo[] = ARTICLE_SILOS.filter(
    (silo) => silo.key !== 'company'
);

const SILO_MAP: Record<string, ArticleSilo> = Object.fromEntries(
    ARTICLE_SILOS.flatMap((silo) => silo.slugs.map((slug) => [slug, silo]))
);

/** Resolve the silo for an article slug, or null when the article is unclassified. */
export function getArticleSilo(slug: string): ArticleSilo | null {
    return SILO_MAP[slug] ?? null;
}

/** Resolve a silo by its category key. */
export function getSiloByKey(key: string): ArticleSilo | undefined {
    return ARTICLE_SILOS.find((silo) => silo.key === key);
}