/**
 * Revalidate cached public content after an admin mutation (article create,
 * edit, publish, unpublish, restore or delete).
 *
 * Two cache layers hold rendered public content:
 *  1. The Nitro SSR route-rule cache (`/articles/**`, `/authors/**`, `swr: 300`).
 *     It lives on the server, so the client asks the same-origin
 *     `/api/revalidate-content` route to drop it.
 *  2. Nuxt's client-side `useAsyncData` payload, keyed per page. It survives
 *     client-side navigation for the whole SPA session, so the public keys are
 *     cleared here too, making the next visit refetch.
 *
 * The admin-side keys (the article list and the article being edited) are left
 * untouched: the article currently on screen is refreshed via its own
 * `refresh()`, and clearing a mounted key would blank the current page.
 */
export const useContentRevalidation = () => {
    const revalidateContent = async (options: { articleSlug?: string } = {}): Promise<void> => {
        // The cache and its purge endpoint only exist on the server.
        if (import.meta.server) return;

        try {
            await $fetch('/api/revalidate-content', { method: 'POST' });
        } catch (error) {
            // Never let cache invalidation break the admin flow: the write has
            // already succeeded and the SWR entry will expire on its own.
            console.error('[useContentRevalidation] Failed to purge public content cache:', error);
        }

        clearNuxtData('public-articles');
        if (options.articleSlug) {
            clearNuxtData(`public-article-${options.articleSlug}`);
        }
    };

    return { revalidateContent };
};
