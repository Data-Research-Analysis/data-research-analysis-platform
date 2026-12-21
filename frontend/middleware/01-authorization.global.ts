import { useLoggedInUserStore } from "@/stores/logged_in_user";
import { getAuthToken } from "@/composables/AuthToken";
import { baseUrl, isPlatformEnabled, isPlatformLoginEnabled, isPlatformRegistrationEnabled } from "@/composables/Utils";
import { useLogout } from "@/composables/useLogout";
import type { RouteLocationNormalized } from "vue-router";

/**
 * Full session teardown: clears the auth token, every Pinia store and
 * client-side caches. Used whenever a token is found to be invalid so the
 * next user never sees the previous user's in-memory data.
 */
function clearSessionState() {
  const { logout } = useLogout();
  logout();
}

// Cache token validation for 30 seconds to avoid repeated API calls
const tokenValidationCache = new Map<string, { isValid: boolean; timestamp: number }>();
const CACHE_DURATION = 30000; // 30 seconds

function isTokenValidationCached(token: string): boolean | null {
  const cached = tokenValidationCache.get(token);
  if (!cached) return null;
  
  const now = Date.now();
  if (now - cached.timestamp > CACHE_DURATION) {
    tokenValidationCache.delete(token);
    return null;
  }
  
  return cached.isValid;
}

function cacheTokenValidation(token: string, isValid: boolean) {
  tokenValidationCache.set(token, {
    isValid,
    timestamp: Date.now()
  });
}

// Define public routes that don't require authentication
function isPublicRoute(path: string): boolean {
  const publicRoutes = [
    '/',
    '/login',
    '/register',
    '/pricing',
    '/about',
    '/agencies',
    '/features',
    '/for-in-house-teams',
    '/sample-plan',
    '/privacy-policy',
    '/terms-conditions',
    '/return-refund-policy',
    '/cancellation-policy',
    '/articles',
    '/authors',
    '/enterprise-contact',
    '/prove-marketing-roi',
    '/connect-marketing-spend-to-revenue',
    '/invisible-drain',
  ];
  
  const publicPatterns = [
    /^\/articles\/.+$/,           // /articles/[slug]
    /^\/authors\/.+$/,            // /authors/[slug]
    /^\/public-report\/.+$/,       // /public-report/[key]
    /^\/public-dashboard\/.+$/,    // /public-dashboard/[key]
    /^\/public-acquisition\/.+$/,  // /public-acquisition/[key]
    /^\/verify-email\/.+$/,       // /verify-email/[code]
    /^\/forgot-password/,         // /forgot-password and /forgot-password/[code]
    /^\/unsubscribe\/.+$/,        // /unsubscribe/[code]
    /^\/email-funnels\/unsubscribed$/, // /email-funnels/unsubscribed — unsubscribe confirmation page
    /^\/connect\/.+$/,            // /connect/[provider] — OAuth callback landing pages
    /^\/oauth\/.+$/,              // /oauth/[provider]/callback — Google OAuth callback
    /^\/organization-invitations\/accept\/.+$/,  // /organization-invitations/accept/[token] — Public invitation view page
    /^\/resources(\/.*)?$/,       // /resources and /resources/[slug] — public lead generator pages
    /^\/guest\/plan\/.+$/,        // /guest/plan/[token] — guest plan builder lead-in
    /^\/uses(\/.*)?$/,           // /uses and /uses/[page] — public bottom-of-funnel "uses" pages
  ];
  
  // Check exact matches
  if (publicRoutes.includes(path)) {
    return true;
  }
  
  // Check pattern matches
  return publicPatterns.some(pattern => pattern.test(path));
}

// Define routes that require authentication
// Any non-public route requires authentication
function requiresAuthentication(path: string): boolean {
  return !isPublicRoute(path);
}

/**
 * True when the target route is the unmatched-route catch-all
 * (`pages/[...slug].vue`). Such routes must render a real 404, never be
 * treated as protected and redirected to /login (that produced soft-404s).
 */
function isCatchAllRoute(to: RouteLocationNormalized): boolean {
  return to.matched.some((record) => {
    const name = String(record.name || '')
    const path = String(record.path || '')
    return name === 'catch-all' || path.includes('(.*)*') || path.includes('pathMatch')
  })
}

export default defineNuxtRouteMiddleware(async (to, from) => {
  // `/logout` is not a page — it only terminates the session. Handle it here,
  // before the catch-all 404 logic, so it never renders a 404.
  if (to.path === '/logout') {
    const { logout } = useLogout();
    logout();
    return navigateTo(isPlatformEnabled() ? '/login' : '/');
  }

  // Unknown/unmatched routes must 404 (handled by pages/[...slug].vue),
  // not be redirected to /login.
  if (isCatchAllRoute(to)) {
    return
  }

  // Set batch context if batch ID exists (set by 00-route-loader)
  const batchId = to.meta.loaderBatchId as string | undefined
  if (batchId && import.meta.client) {
    const { setBatchContext } = useGlobalLoader()
    setBatchContext(batchId)
  }
  
  try {
    // Check if running on server side
    const isServer = typeof window === 'undefined'
    const token = getAuthToken();
  const loggedInUserStore = useLoggedInUserStore();
  
  // OPTIMIZATION: Skip token validation for public routes
  if (isPublicRoute(to.path)) {
    // If user has token and tries to access login/register/home, redirect to projects
    if (token && (to.path === '/login' || to.path === '/register' || to.path === '/')) {
      return navigateTo('/projects');
    }
    
    return; // Allow access to public routes without validation
  }
  
  if (token) {
    let isAuthorized = false;
      
      // During SSR, skip token validation (will be validated on client)
      // This prevents ECONNREFUSED errors when backend is not accessible during SSR
      if (isServer) {
        // Assume authorized during SSR, client will validate
        isAuthorized = true;
      } else {
        // Client-side: validate token with backend (only for protected routes)
        
        // OPTIMIZATION: Check cache first to avoid repeated API calls
        const cachedValidation = isTokenValidationCached(token);
        if (cachedValidation !== null) {
          isAuthorized = cachedValidation;
          
          if (!isAuthorized) {
            clearSessionState();
            tokenValidationCache.delete(token);
            return navigateTo("/login");
          }
        } else {
          // Cache miss - validate with backend
          try {
            const requestOptions = {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Authorization-Type": "non-auth",

              },
            };
            const response = await fetch(
              `${baseUrl()}/auth/validate-token`,
              requestOptions,
            );
            
            // Handle different response statuses appropriately
            if (response.status === 401 || response.status === 403) {
              // Token is invalid/expired - clear it and redirect to login
              cacheTokenValidation(token, false);
              clearSessionState();
              return navigateTo("/login");
            } else if (response.status === 429 || response.status >= 500) {
              // Rate limited or server error - DO NOT cache as invalid, just allow navigation
              // The user may be able to retry, or the server will be checked again later
              console.warn(`Token validation transient failure (${response.status}), allowing navigation to continue`);
              return;
            } else if (!response.ok) {
              // Other unexpected errors - allow navigation to continue
              console.warn(`Token validation received unexpected status ${response.status}, allowing navigation`);
              return;
            }
            
            const data = await response.json();
            if (data?.message === "validated token") {
              isAuthorized = true;
              cacheTokenValidation(token, true);
            } else {
              // Token is invalid - clear it and redirect to login
              cacheTokenValidation(token, false);
              clearSessionState();
              return navigateTo("/login");
            }
          } catch (error) {
            // If fetch fails (backend not available), allow navigation to continue
            // The page will show an error or the backend will be checked again later
            console.error('Token validation failed (backend may be unavailable):', error);
            // Allow the route to proceed - don't block the user
            return;
          }
        }
      }
      
      if (isAuthorized) {
        // Fetch fresh user data from backend to ensure email_verified_at and other fields are up to date
        // This runs once per session when token is first validated
        if (!isServer && !loggedInUserStore.getLoggedInUser()?.email_verified_at) {
          await loggedInUserStore.retrieveLoggedInUser();
        }
        
        // Check if user is trying to access admin pages
        if (to.path.startsWith("/admin")) {
          const currentUser = loggedInUserStore.getLoggedInUser();
          // If user data isn't loaded yet, allow access temporarily
          // The page will handle authorization once user data loads
          if (!currentUser) {
            return; // Allow access, user data will be validated by the page
          }
          
          if (currentUser.user_type === "admin") {
            return; // Allow admin access
          } else {
            return navigateTo("/projects"); // Non-admin can't access admin pages
          }
        }
        
        // If authenticated user tries to access login/register, redirect to projects
        if (to.path === "/login" || to.path === "/register") {
          return navigateTo("/projects");
        }
        
        // Allow access to all other pages when authenticated (including homepage for pricing/upgrades)
        return;
      }
  } else {
      // No token - check if route requires authentication
      if (requiresAuthentication(to.path)) {
        return navigateTo("/login");
      }
      
      // Public routes - allow access with platform checks
      if (isPlatformEnabled()) {
        if (to.path === '/login') {
          if (isPlatformLoginEnabled()) {
            return;
          } else {
            return navigateTo("/");
          }
        } else if (to.path === '/register') {
          if (isPlatformRegistrationEnabled()) {
            return;
          } else {
            return navigateTo("/");
          }
        }
      } else {
        if (to.path === "/privacy-policy" || to.path === "/terms-conditions") {
          return;
        }
      }
    }
  
  } finally {
    // Clear batch context after authorization completes (always runs)
    if (batchId && import.meta.client) {
      const { clearBatchContext } = useGlobalLoader()
      clearBatchContext()
    }
  }
});
