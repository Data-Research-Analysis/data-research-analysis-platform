import type { MaybeRefOrGetter } from 'vue';
import type { IAuthor } from '@/types/IAuthor';
import type { IArticle } from '@/types/IArticle';
import { fetchWithRetry, publicReadHeaders } from './usePublicApi';

interface PublicAuthorResponse {
  author: IAuthor;
  articles: IArticle[];
}

/**
 * Fetch a public author profile and their published articles by slug.
 * Mirrors usePublicArticle: the public author endpoint requires a generated
 * non-auth token, which is fetched/cached via usePublicApi.
 */
export const usePublicAuthor = (slugInput: MaybeRefOrGetter<string>) => {
  const config = useRuntimeConfig();
  const apiUrl = config.public.NUXT_API_URL;
  // Server-only: lets the backend exempt trusted SSR traffic from rate limiting.
  const internalSecret = import.meta.server
    ? (config.internalRequestSecret as string | undefined)
    : undefined;
  const slug = computed(() => toValue(slugInput));

  const { data, pending, error, refresh } = useAsyncData<PublicAuthorResponse | null>(
    () => `public-author-${slug.value}`,
    async () => {
      const url = `${apiUrl}/author/${encodeURIComponent(slug.value)}`;
      try {
        return await fetchWithRetry(async () => {
          const headers = await publicReadHeaders(apiUrl, internalSecret);
          return $fetch<PublicAuthorResponse>(url, { headers });
        });
      } catch (err: any) {
        const status = err?.statusCode ?? err?.status ?? err?.response?.status;
        // A genuine 404 means the author does not exist. Anything else is
        // transient and is surfaced so SSR does not emit a soft-404.
        if (status === 404) return null;
        console.error('[usePublicAuthor] Error fetching author:', err);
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

  return {
    author: computed(() => data.value?.author ?? null),
    articles: computed(() => data.value?.articles ?? []),
    pending,
    error,
    refresh,
  };
};
