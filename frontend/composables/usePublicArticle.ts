import type { MaybeRefOrGetter } from 'vue';
import type { IArticle } from '@/types/IArticle';
import { fetchWithRetry, publicReadHeaders } from './usePublicApi';

/**
 * Fetch a single published article (full body) by slug.
 *
 * The article list endpoint no longer returns article bodies, so the detail
 * page fetches its own article here. The key is derived from the slug and the
 * call is watched, so client-side navigation between articles refetches.
 *
 * This is async and awaits the underlying request so callers can inspect the
 * resolved value (e.g. to return a 404/503 instead of a soft-404 page).
 */
export const usePublicArticle = async (slugInput: MaybeRefOrGetter<string>) => {
  const config = useRuntimeConfig();
  const apiUrl = config.public.NUXT_API_URL;
  // Server-only: lets the backend exempt trusted SSR traffic from rate limiting.
  const internalSecret = import.meta.server
    ? (config.internalRequestSecret as string | undefined)
    : undefined;
  const slug = computed(() => toValue(slugInput));

  const { data: article, pending, error, refresh } = await useAsyncData<IArticle | null>(
    () => `public-article-${slug.value}`,
    async () => {
      const url = `${apiUrl}/article/${encodeURIComponent(slug.value)}`;
      try {
        return await fetchWithRetry(async () => {
          const headers = await publicReadHeaders(apiUrl, internalSecret);
          return $fetch<IArticle>(url, { headers });
        });
      } catch (err: any) {
        const status = err?.statusCode ?? err?.status ?? err?.response?.status;
        // A genuine 404 means the article does not exist: let the page render
        // its "not found" state. Anything else is transient and must be thrown
        // so SSR returns 503 instead of a 200 soft-404 with fallback metadata.
        if (status === 404) return null;
        console.error('[usePublicArticle] Error fetching article:', err);
        throw err;
      }
    },
    {
      lazy: false,
      server: true,
      dedupe: 'defer',
      watch: [slug],
    }
  );

  return { article, pending, error, refresh };
};
