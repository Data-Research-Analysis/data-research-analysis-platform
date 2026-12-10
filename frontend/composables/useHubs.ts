import type { IHub } from '@/types/IHub';
import { fetchWithRetry, publicReadHeaders } from './usePublicApi';

/**
 * Fetch the active hubs (database-managed content hubs) used by the article
 * up-link and the "From this hub" strips on landing pages.
 *
 * Hubs resolve to their URL, exact-match anchor text, and article cluster from
 * the backend, so adding a new hub requires no frontend change.
 */
export const useHubs = () => {
    const config = useRuntimeConfig();
    const apiUrl = config.public.NUXT_API_URL;
    const internalSecret = import.meta.server
        ? (config.internalRequestSecret as string | undefined)
        : undefined;

    const { data: hubs, pending, error, refresh } = useAsyncData<IHub[]>(
        'public-hubs',
        async () => {
            try {
                const data = await fetchWithRetry(async () => {
                    const headers = await publicReadHeaders(apiUrl, internalSecret);
                    return $fetch<IHub[]>(`${apiUrl}/hub/list`, { headers });
                });
                return data ?? [];
            } catch (err) {
                console.error('[useHubs] Error fetching hubs:', err);
                return [];
            }
        },
        {
            lazy: false,
            server: true,
            dedupe: 'defer',
        }
    );

    return { hubs, pending, error, refresh };
};