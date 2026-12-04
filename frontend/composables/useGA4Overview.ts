import { useAppFetch } from '@/composables/useAppFetch'
import { baseUrl } from '~/composables/Utils'
import { getAuthToken } from '~/composables/AuthToken'

/** Filters captured by a public acquisition link. */
export interface IAcquisitionShareFilters {
    preset: string
    engagedTrafficOnly: boolean
    dataSourceId?: number | null
}

/** Active public acquisition link for a project. */
export interface IAcquisitionShareLink {
    key: string
    expiresAt: string
    preset: string
    engagedTrafficOnly: boolean
    dataSourceId: number | null
}

/**
 * Composable for the GA4 acquisition overview. Reads the GA4 Data API
 * aggregate tables via the platform backend (no BigQuery layer required).
 * Also manages the public share link for the acquisition view.
 */
export const useGA4Overview = () => {
    const authHeaders = () => ({
        Authorization: `Bearer ${getAuthToken()}`,
        'Authorization-Type': 'auth',
    })

    const getOverview = async (
        projectId: number,
        preset: string = 'last_90_days',
        startDate?: string,
        endDate?: string,
        dataSourceId?: number | null,
        engagedTrafficOnly: boolean = true,
    ): Promise<any | null> => {
        try {
            const params = new URLSearchParams({ preset })
            if (startDate && endDate) {
                params.set('startDate', startDate)
                params.set('endDate', endDate)
            }
            if (dataSourceId != null) {
                params.set('dataSourceId', String(dataSourceId))
            }
            params.set('engagedTrafficOnly', engagedTrafficOnly ? 'true' : 'false')
            const res = await useAppFetch<{ success: boolean; data: any }>(
                `${baseUrl()}/ga4/overview/${projectId}?${params.toString()}`,
                { headers: authHeaders() },
            )
            return res.data
        } catch (error) {
            console.error('[useGA4Overview] overview error:', error)
            return null
        }
    }

    /** The project's active acquisition share link, or null. */
    const getShareKey = async (projectId: number): Promise<IAcquisitionShareLink | null> => {
        try {
            const res = await useAppFetch<{ success: boolean; share: IAcquisitionShareLink | null }>(
                `${baseUrl()}/ga4/share/${projectId}`,
                { headers: authHeaders() },
            )
            return res?.success ? res.share : null
        } catch (error) {
            console.error('[useGA4Overview] getShareKey failed:', error)
            return null
        }
    }

    /** Generate (or replace) the public acquisition link for the current filters. */
    const generateShareKey = async (
        projectId: number,
        filters: IAcquisitionShareFilters,
        expiryDays: number = 30,
    ): Promise<{ key: string; expiresAt: string } | null> => {
        try {
            const res = await useAppFetch<{ success: boolean; key: string; expiresAt: string }>(
                `${baseUrl()}/ga4/share`,
                {
                    method: 'POST',
                    headers: authHeaders(),
                    body: {
                        projectId,
                        preset: filters.preset,
                        engagedTrafficOnly: filters.engagedTrafficOnly,
                        dataSourceId: filters.dataSourceId ?? null,
                        expiryHours: expiryDays * 24,
                    },
                },
            )
            return res?.success ? { key: res.key, expiresAt: res.expiresAt } : null
        } catch (error) {
            console.error('[useGA4Overview] generateShareKey failed:', error)
            return null
        }
    }

    /** Revoke the acquisition share link for a project. */
    const revokeShareKey = async (projectId: number): Promise<boolean> => {
        try {
            const res = await useAppFetch<{ success: boolean }>(
                `${baseUrl()}/ga4/share/${projectId}`,
                { method: 'DELETE', headers: authHeaders() },
            )
            return res?.success ?? false
        } catch (error) {
            console.error('[useGA4Overview] revokeShareKey failed:', error)
            return false
        }
    }

    /**
     * Fetch a public acquisition overview by key (unauthenticated). Uses the
     * same non-auth token handshake as public reports/dashboards.
     */
    const getPublicOverview = async (key: string): Promise<{
        data: any
        branding: any
        projectId: number
        preset: string
        engagedTrafficOnly: boolean
    } | null> => {
        try {
            const tokenRes = await useAppFetch<{ token: string }>(`${baseUrl()}/generate-token`)
            const res = await useAppFetch<{
                success: boolean
                data: any
                branding: any
                projectId: number
                preset: string
                engagedTrafficOnly: boolean
            }>(`${baseUrl()}/ga4/public/${key}`, {
                headers: {
                    Authorization: `Bearer ${tokenRes.token}`,
                    'Authorization-Type': 'non-auth',
                },
            })
            return res?.success ? res : null
        } catch (error) {
            console.error('[useGA4Overview] getPublicOverview failed:', error)
            return null
        }
    }

    return { getOverview, getShareKey, generateShareKey, revokeShareKey, getPublicOverview }
}
