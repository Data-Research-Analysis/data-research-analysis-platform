/**
 * Nitro server route: drop the cached SSR render of the public content pages
 * (article list/detail and author pages).
 *
 * Those routes are cached via `routeRules` (`swr: 300` in nuxt.config.ts). The
 * cache lives on the server (Nitro's `cache` storage), so a client that has just
 * saved an article cannot clear it directly - it asks this same-origin route to
 * do it. Without this, an edited article keeps serving the pre-edit render until
 * the SWR entry expires.
 *
 * Accessible at: POST /api/revalidate-content
 */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const backendUrl = config.public.NUXT_API_URL || config.public.apiBase || 'http://localhost:3002';

  // Only authenticated users may drop the public cache. Reuse the caller's
  // token (cookie is sent automatically for same-origin requests) and verify it
  // against the backend before purging.
  const authorizationHeader = getHeader(event, 'authorization');
  const cookieToken = getCookie(event, 'dra_auth_token');
  const authorization = authorizationHeader || (cookieToken ? `Bearer ${cookieToken}` : '');

  if (!authorization) {
    setResponseStatus(event, 401);
    return { success: false, message: 'Not authenticated' };
  }

  try {
    await $fetch(`${backendUrl}/auth/me`, {
      headers: {
        Authorization: authorization,
        'Authorization-Type': 'auth',
      },
    });
  } catch (error: any) {
    const status = error?.response?.status || error?.statusCode;
    setResponseStatus(event, status === 401 ? 401 : 502);
    return { success: false, message: 'Not authorised to revalidate content' };
  }

  // Clear the route-rule cache. Keys are stored under the `nitro/routes` group
  // inside Nitro's `cache` mount (Redis in production, filesystem in the default
  // dev setup); reading and removing them works regardless of the driver.
  const cache = useStorage('cache');
  const keys = await cache.getKeys('nitro/routes');
  await Promise.all(keys.map((key) => cache.removeItem(key)));

  return { success: true, purged: keys.length };
});
