/**
 * Shared helpers for calling the public (non-auth) content API from Nuxt.
 *
 * Two problems motivated these helpers:
 *
 *  1. Every public request fetched a brand-new token from `/generate-token`,
 *     multiplying backend load during crawls. The token is now cached in
 *     module scope and reused (it carries no payload and no expiry).
 *  2. When the backend rate limiter answered with 429, the SSR fetch failed and
 *     the article page rendered fallback metadata + "Article not found" as a
 *     200 response — a soft 404 that search engines refuse to index. We now
 *     retry transient failures and tag server-side requests so the backend can
 *     exempt our own trusted SSR traffic from rate limiting.
 */

const TOKEN_TTL_MS = 30 * 60 * 1000;
let cachedToken: { value: string; expiresAt: number } | null = null;
let inflightTokenRequest: Promise<string> | null = null;

/** Discard the cached token, e.g. after the backend rejects it with a 401. */
export const invalidatePublicToken = (): void => {
  cachedToken = null;
};

/** Server-only header that marks a request as trusted internal SSR traffic. */
const internalRequestHeaders = (internalSecret?: string): Record<string, string> => {
  return internalSecret ? { 'X-Internal-Request': internalSecret } : {};
};

/**
 * Fetch (and cache) the shared public non-auth token.
 *
 * The cache lives in module scope, so all SSR requests in the same Node process
 * share one token instead of generating a new one per request.
 */
export const getPublicToken = async (apiUrl: string, internalSecret?: string): Promise<string> => {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }
  if (inflightTokenRequest) {
    return inflightTokenRequest;
  }

  inflightTokenRequest = (async () => {
    const response = await $fetch<{ token: string }>(`${apiUrl}/generate-token`, {
      headers: internalRequestHeaders(internalSecret),
    });
    cachedToken = { value: response.token, expiresAt: Date.now() + TOKEN_TTL_MS };
    return response.token;
  })().finally(() => {
    inflightTokenRequest = null;
  });

  return inflightTokenRequest;
};

/** Build the headers required by authenticated public read endpoints. */
export const publicReadHeaders = async (
  apiUrl: string,
  internalSecret?: string
): Promise<Record<string, string>> => {
  const token = await getPublicToken(apiUrl, internalSecret);
  return {
    Authorization: `Bearer ${token}`,
    'Authorization-Type': 'non-auth',
    ...internalRequestHeaders(internalSecret),
  };
};

const getErrorStatus = (error: any): number | undefined =>
  error?.statusCode ?? error?.status ?? error?.response?.status;

/**
 * Retry a request on transient failures (429 / 5xx / network errors).
 *
 * Non-transient client errors (404, 403 ...) are re-thrown immediately so
 * callers can distinguish "does not exist" from "temporarily unavailable".
 * A 401 clears the cached token so the next attempt fetches a fresh one.
 */
export const fetchWithRetry = async <T>(
  fetcher: () => Promise<T>,
  retries = 2
): Promise<T> => {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetcher();
    } catch (error: any) {
      lastError = error;
      const status = getErrorStatus(error);

      if (status === 401) {
        invalidatePublicToken();
      } else if (status && status !== 429 && status < 500) {
        throw error;
      }

      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 200 * 2 ** attempt));
      }
    }
  }

  throw lastError;
};
