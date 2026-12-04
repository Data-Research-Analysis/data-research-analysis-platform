import { useArticlesStore } from '@/stores/articles';
import type { IArticle } from '@/types/IArticle';
import { fetchWithRetry, publicReadHeaders } from './usePublicApi';

export const usePublicArticles = () => {
  const articlesStore = useArticlesStore();

  // Get runtime config BEFORE the async function to avoid context issues
  const config = useRuntimeConfig();
  const apiUrl = config.public.NUXT_API_URL;
  // Server-only: lets the backend exempt trusted SSR traffic from rate limiting.
  const internalSecret = import.meta.server
    ? (config.internalRequestSecret as string | undefined)
    : undefined;

  const { data: articles, pending, error, refresh } = useAsyncData<IArticle[]>(
    'public-articles',
    async () => {
      try {
        const data = await fetchWithRetry(async () => {
          const headers = await publicReadHeaders(apiUrl, internalSecret);
          return $fetch<IArticle[]>(`${apiUrl}/article/list`, { headers });
        });

        // Sync with store for client-side navigation
        if (import.meta.client && data) {
          articlesStore.setArticles(data);
        }

        return data;
      } catch (err) {
        console.error('[usePublicArticles] Error fetching public articles:', err);
        // Return empty array instead of throwing: the list only powers the
        // related-articles block, so a failure here must not break the page.
        return [];
      }
    },
    {
      lazy: false,
      server: true,
      dedupe: 'defer',
      // Strip heavy article bodies from the list payload (defensive: the list
      // endpoint already omits them). The detail page fetches its own body.
      transform: (data) => (data || []).map((item: any) => {
        if (!item || !item.article) return item;
        const { content: _content, content_markdown: _contentMarkdown, ...article } = item.article;
        return { ...item, article };
      })
    }
  );

  return { articles, pending, error, refresh };
};
