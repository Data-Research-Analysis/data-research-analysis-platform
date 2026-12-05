import { google } from 'googleapis';
import { IAPIConnectionDetails } from '../types/IAPIConnectionDetails.js';
import { GoogleOAuthService } from './GoogleOAuthService.js';

/**
 * Google Search Console (Search Analytics) service.
 *
 * The GA4 Data API can return the four `organicGoogleSearch*` metrics but has
 * no organic-search *query* dimension, and it rejects `date` alongside the
 * organic search landing-page dimension, so date-grained organic rows are only
 * available from the Search Console API. This service reuses the GA4
 * connection's OAuth token (the `webmasters.readonly` scope is bundled with the
 * GA4 consent) and exposes:
 *   - `resolveSiteUrl` — match a GA4 property to one of its linked Search
 *     Console sites (via the property's web data stream URL),
 *   - `queryByQuery` — organic clicks/impressions/CTR/position per search query
 *     per day over a date range, and
 *   - `queryByPage` — the same metrics per landing page per day.
 */

/**
 * One query-level Search Console row for a single day. Rows are stored per
 * day so the acquisition report can be filtered to the selected date range
 * (the GA4 Data API cannot return the organic search metrics by date).
 */
export interface IGscQueryRow {
    query: string;
    date: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
}

/** One landing-page Search Console row for a single day. */
export interface IGscPageRow {
    page: string;
    date: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
}

/** Search Console caps a single page at 25k rows. */
const GSC_PAGE_SIZE = 25000;
/** Hard safety cap so a runaway pagination loop cannot exhaust memory. */
const GSC_MAX_ROWS = 250000;
/** Search Console keeps at most 16 months (~480 days) of data. */
const GSC_MAX_LOOKBACK_DAYS = 480;

export class GoogleSearchConsoleService {
    private static instance: GoogleSearchConsoleService;

    private constructor() {}

    public static getInstance(): GoogleSearchConsoleService {
        if (!GoogleSearchConsoleService.instance) {
            GoogleSearchConsoleService.instance = new GoogleSearchConsoleService();
        }
        return GoogleSearchConsoleService.instance;
    }

    /** Authenticated Search Console client built from the stored OAuth tokens. */
    private getSearchConsoleClient(connectionDetails: IAPIConnectionDetails): any {
        const oauth2Client = GoogleOAuthService.getInstance().getAuthenticatedClient(
            connectionDetails.oauth_access_token,
            connectionDetails.oauth_refresh_token,
        );
        return google.searchconsole({ version: 'v1', auth: oauth2Client });
    }

    /** Authenticated Analytics Admin client, used to read the property's data streams. */
    private getAdminClient(connectionDetails: IAPIConnectionDetails): any {
        const oauth2Client = GoogleOAuthService.getInstance().getAuthenticatedClient(
            connectionDetails.oauth_access_token,
            connectionDetails.oauth_refresh_token,
        );
        return google.analyticsadmin({ version: 'v1beta', auth: oauth2Client });
    }

    /** All Search Console sites the connected account can read. */
    public async listSites(connectionDetails: IAPIConnectionDetails): Promise<string[]> {
        const client = this.getSearchConsoleClient(connectionDetails);
        const res = await client.sites.list();
        return (res?.data?.siteEntry || [])
            .map((entry: any) => entry?.siteUrl)
            .filter((url: any): url is string => typeof url === 'string' && url.length > 0);
    }

    /**
     * Resolve the Search Console site URL for a GA4 property by matching the
     * property's web data stream host against the account's accessible sites.
     * Returns null when nothing matches (the caller skips the report rather
     * than failing the whole sync).
     */
    public async resolveSiteUrl(
        connectionDetails: IAPIConnectionDetails,
        propertyId: string,
    ): Promise<string | null> {
        let sites: string[];
        try {
            sites = await this.listSites(connectionDetails);
        } catch (error: any) {
            console.warn('[GSC] failed to list sites:', error?.message);
            return null;
        }
        if (sites.length === 0) return null;

        const hosts = await this.getPropertyHosts(connectionDetails, propertyId);
        for (const host of hosts) {
            // Prefer a domain property (`sc-domain:`) when present.
            const domainMatch = sites.find((s) => s === `sc-domain:${host}`);
            if (domainMatch) return domainMatch;
            const urlMatch = sites.find((s) => this.hostOf(s) === host);
            if (urlMatch) return urlMatch;
        }

        // Fall back to the only site when the account has exactly one.
        return sites.length === 1 ? sites[0] : null;
    }

    /** Web data stream hostnames for a GA4 property (e.g. `example.com`). */
    private async getPropertyHosts(
        connectionDetails: IAPIConnectionDetails,
        propertyId: string,
    ): Promise<string[]> {
        try {
            const admin = this.getAdminClient(connectionDetails);
            const parent = propertyId.startsWith('properties/')
                ? propertyId
                : `properties/${propertyId}`;
            const res = await admin.properties.dataStreams.list({ parent });
            const hosts = new Set<string>();
            for (const stream of res?.data?.dataStreams || []) {
                const uri = stream?.webStreamData?.defaultUri;
                const host = uri ? this.hostOf(uri) : null;
                if (host) hosts.add(host);
            }
            return Array.from(hosts);
        } catch (error: any) {
            console.warn('[GSC] failed to read GA4 data streams:', error?.message);
            return [];
        }
    }

    /** Normalize a URL (or a `sc-domain:` value) to a bare hostname. */
    private hostOf(value: string): string | null {
        if (!value) return null;
        try {
            const candidate = value.startsWith('sc-domain:')
                ? `https://${value.slice('sc-domain:'.length)}`
                : value;
            return new URL(candidate).hostname.replace(/^www\./i, '').toLowerCase();
        } catch {
            return null;
        }
    }

    /**
     * Run a Search Analytics query for the given dimensions, paginating until
     * the range is exhausted. Each returned row carries raw `keys` (ordered
     * like `dimensions`), `clicks`, `impressions`, `ctr` and `position`.
     */
    private async queryDimensions(
        connectionDetails: IAPIConnectionDetails,
        siteUrl: string,
        startDate: string,
        endDate: string,
        dimensions: string[],
    ): Promise<any[]> {
        const client = this.getSearchConsoleClient(connectionDetails);
        const out: any[] = [];
        let startRow = 0;

        while (out.length < GSC_MAX_ROWS) {
            const res = await client.searchanalytics.query({
                siteUrl,
                requestBody: {
                    startDate,
                    endDate,
                    dimensions,
                    rowLimit: GSC_PAGE_SIZE,
                    startRow,
                },
            });
            const rows: any[] = res?.data?.rows || [];
            for (const row of rows) out.push(row);
            if (rows.length < GSC_PAGE_SIZE) break;
            startRow += GSC_PAGE_SIZE;
        }

        return out;
    }

    /**
     * Fetch organic search clicks/impressions/CTR/position per search query for
     * each day in the range, paginating until the range is exhausted.
     */
    public async queryByQuery(
        connectionDetails: IAPIConnectionDetails,
        siteUrl: string,
        startDate: string,
        endDate: string,
    ): Promise<IGscQueryRow[]> {
        const rows = await this.queryDimensions(connectionDetails, siteUrl, startDate, endDate, ['query', 'date']);
        return rows.map((row) => ({
            query: row?.keys?.[0] || '(not set)',
            date: row?.keys?.[1] || '',
            clicks: Number(row?.clicks) || 0,
            impressions: Number(row?.impressions) || 0,
            ctr: Number(row?.ctr) || 0,
            position: Number(row?.position) || 0,
        }));
    }

    /**
     * Fetch organic search clicks/impressions/CTR/position per landing page for
     * each day in the range. The `page` value is the full URL as reported by
     * Search Console.
     */
    public async queryByPage(
        connectionDetails: IAPIConnectionDetails,
        siteUrl: string,
        startDate: string,
        endDate: string,
    ): Promise<IGscPageRow[]> {
        const rows = await this.queryDimensions(connectionDetails, siteUrl, startDate, endDate, ['page', 'date']);
        return rows.map((row) => ({
            page: row?.keys?.[0] || '',
            date: row?.keys?.[1] || '',
            clicks: Number(row?.clicks) || 0,
            impressions: Number(row?.impressions) || 0,
            ctr: Number(row?.ctr) || 0,
            position: Number(row?.position) || 0,
        }));
    }

    /** Clamp a lookback window to Search Console's 16-month limit. */
    public static clampLookbackDays(days: number): number {
        if (!Number.isFinite(days) || days <= 0) return 90;
        return Math.min(Math.floor(days), GSC_MAX_LOOKBACK_DAYS);
    }
}
