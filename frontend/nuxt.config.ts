// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

// Google Tag Manager container ID (optional). When unset, no GTM snippet is
// injected and all analytics features are disabled to prevent silent failures.
const gtmId = process.env.NUXT_GTM_ID;

// Nitro's SSR `swr` cache (public article/author pages) is kept in Redis so it
// is shared across instances and survives restarts, instead of the default
// per-node filesystem cache. Mirrors the backend's Redis env: an explicit
// NUXT_REDIS_URL wins, otherwise the shared REDIS_* variables are used, and a
// local Redis on :6379 is assumed for local development.
const redisCacheUrl = (() => {
  if (process.env.NUXT_REDIS_URL) return process.env.NUXT_REDIS_URL;
  const host = process.env.REDIS_HOST || 'localhost';
  const port = process.env.REDIS_PORT || process.env.REDIS_DOCKER_PORT || process.env.REDIS_LOCAL_PORT || '6379';
  const password = process.env.REDIS_PASSWORD ? `:${encodeURIComponent(process.env.REDIS_PASSWORD)}@` : '';
  return `redis://${password}${host}:${port}`;
})();

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  ssr: true,
  app: {
    head: {
      title: 'Data Research Analysis',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/logo.png' },
        // Preload the primary (latin) Inter subset so it is available at first
        // paint instead of swapping in later. The font is self-hosted (see
        // assets/css/fonts.css) so there is no third-party render-blocking CSS.
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter/inter-latin.woff2', crossorigin: 'anonymous' }
      ],
      meta: [
        { name: 'theme-color', content: '#3C8DBC' }
      ],
      style: [
        {
          // Critical Font Awesome styles to prevent FOUC (icon flash of unstyled content)
          // Full styles loaded via fontawesome.ts plugin import
          innerHTML: '.svg-inline--fa{display:inline-block;height:1em;overflow:visible;vertical-align:-.125em}svg:not(:root).svg-inline--fa,svg:not(:host).svg-inline--fa{overflow:visible;box-sizing:content-box}'
        }
      ],
      script: gtmId ? [
        {
          // Consent Mode v2 defaults — MUST run before GTM loads so the container
          // respects the user's privacy state from the first request. All signals
          // start denied; the cookie banner grants analytics and/or advertising.
          // url_passthrough + ads_data_redaction improve Google Ads conversion
          // measurement when advertising consent is denied (cookieless modeling).
          innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:3000});gtag('set','url_passthrough',true);gtag('set','ads_data_redaction',true);`
        },
        {
          // GTM loader
          innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`
        }
      ] : [],
      noscript: gtmId ? [
        {
          innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
        }
      ] : []
    }
  },
  devtools: {
    enabled: false
  },
  devServer: {
    port: process.env.NUXT_PORT ? parseInt(process.env.NUXT_PORT, 10) : 3000,
  },
  // OPTIMIZATION: Enable experimental features for better performance
  experimental: {
    // Enable payload extraction for better hydration
    payloadExtraction: true,
    // Enable component islands for partial hydration
    componentIslands: false,
    // Enable view transitions for smoother navigation
    viewTransition: true,
    // Disable app manifest to prevent Vite pre-transform warning for
    // the #app-manifest virtual module in dead-code branches (if (false) {...})
    appManifest: false,
    // Inline styles for critical CSS to reduce render-blocking requests
    inlineSSRStyles: true,
    // Tree-shake unregistered components from the server bundle
    optimizeSSRImports: false,
  },
  // OPTIMIZATION: Enable tree-shaking and bundle analysis
  features: {
    inlineStyles: true,
  },
  // OPTIMIZATION: Configure router for better performance
  router: {
    options: {
      // Enable link prefetching on hover/visible
      linkActiveClass: 'router-link-active',
      linkExactActiveClass: 'router-link-exact-active',
    }
  },
  routeRules: {
    // Hashed build assets and images are immutable once deployed.
    '/_nuxt/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
    '/assets/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
    '/attribution': { redirect: '/projects' },
    '/attribution/**': { redirect: '/projects' },
    // The free plan builder starts at the website address field on the landing
    // page (no standalone /build-my-free-plan page exists). Generated plan
    // deliverables link to this URL, so resolve it to the homepage.
    '/build-my-free-plan': { redirect: '/?builder=1' },
    '/book-a-demo': { redirect: '/enterprise-contact' },
    '/prove-roi-to-ceo': { redirect: { to: '/prove-marketing-roi#ceo-cfo', statusCode: 301 } },
    '/strategic-velocity': { redirect: { to: '/connect-marketing-spend-to-revenue#reporting-lag', statusCode: 301 } },
    '/exhaustion-wall': { redirect: { to: '/invisible-drain#burnout', statusCode: 301 } },
    '/technical-translation-trap': { redirect: { to: '/invisible-drain#no-data-team', statusCode: 301 } },
    // Compliance/procurement page is not ready yet: commented out from the /uses
    // index and its marketing copy exceeds shipped capabilities, so 301 it away.
    '/uses/compliance-procurement': { redirect: { to: '/uses', statusCode: 301 } },
    // Public content pages are cacheable: serving them from the Nitro cache
    // keeps crawler bursts (Googlebot, SEO spiders) from hammering the backend
    // on every request. Non-200 responses are never served from this cache.
    '/articles': { swr: 300 },
    '/articles/**': { swr: 300 },
    '/authors/**': { swr: 300 },
  },
  // Store the Nitro `cache` mount (SSR route-rule cache) in Redis rather than
  // the filesystem. `base` namespaces the keys so cache entries never collide
  // with the backend's Redis keys. Driver options are passed straight to ioredis.
  nitro: {
    storage: {
      cache: { driver: 'redis', url: redisCacheUrl, base: 'nuxt-cache' },
    },
    devStorage: {
      cache: { driver: 'redis', url: redisCacheUrl, base: 'nuxt-cache' },
    },
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
      // Code-split every component so app-heavy components (charts, the
      // Tiptap editor, dialogs) load only on the pages that actually render
      // them, instead of shipping the entire component graph in the entry chunk.
      lazy: true,
    },
  ],
  css: [
    '~/assets/css/fonts.css',
    '~/assets/css/main.css',
  ],
  vite: {
    server: {
      allowedHosts: ['www.dataresearchanalysis.com', 'dataresearchanalysis.com', 'dataresearchanalysis.test', 'frontend.dataresearchanalysis.test', 'frontend-marketing.dataresearchanalysis.test'],
    },
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
      },
    },
    build: {
      target: 'esnext',
    },
    // The vite-node SSR module loader defaults to a 60s request timeout. When the
    // dev server performs a cold build (dependency pre-bundling, first SSR module
    // transforms) inside Docker or on a busy machine, a single module can take
    // longer than that, which surfaces as "Request timeout after 60000ms for
    // type: module" and crashes the render. Give slow cold builds more headroom.
    // NOTE: this must live here, not in the NUXT_VITE_NODE_OPTIONS env var, which
    // @nuxt/vite-builder overwrites with its own serialized options at runtime.
    viteNode: {
      requestTimeout: 180000,
    },
  },
  plugins: [
    { src: '~/plugins/recaptcha.ts', mode: 'client' },
    { src: '~/plugins/socketio.ts', mode: 'client' },
    { src: '~/plugins/draggable.ts', mode: 'client' },
    { src: '~/plugins/htmlToImage.ts', mode: 'client' },
    { src: '~/plugins/sweetalert2.ts', mode: 'client' },
    { src: '~/plugins/vuetippy.client.ts', mode: 'client' },
    { src: '~/plugins/api-loader.ts', mode: 'client' },
    // fontawesome.ts is universal (works on server for SSR icons)
    // init-user.client.ts, navigation-perf.client.ts, prefetch-links.client.ts auto-detected by .client.ts suffix
    // ga-consent must be explicitly ordered LAST so GTM's dataLayer is initialised first
    { src: '~/plugins/ga-consent.client.ts', mode: 'client' },
  ],
  modules: [
    '@pinia/nuxt',
    ...(process.env.NODE_ENV !== 'production' ? ['@nuxt/test-utils/module'] : []),
  ],
  runtimeConfig: {
    // Server-only shared secret identifying trusted SSR traffic to the backend.
    // Sent as `x-internal-request` so the backend exempts SSR requests from
    // rate limiting. MUST match INTERNAL_REQUEST_SECRET in the backend env.
    // Never exposed to the client because it is not under `public`.
    internalRequestSecret: process.env.NUXT_INTERNAL_REQUEST_SECRET || process.env.INTERNAL_REQUEST_SECRET,
    public: {
      apiBase: process.env.NUXT_API_URL || 'http://localhost:3002',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.dataresearchanalysis.com',
      recaptcha: {
        v3SiteKey: process.env.NUXT_RECAPTCHA_SITE_KEY,
      },
      NUXT_ENV: process.env.NUXT_ENV,
      NUXT_API_URL: process.env.NUXT_API_URL,
      NUXT_PUBLIC_SITE_URL: process.env.NUXT_PUBLIC_SITE_URL,
      NUXT_RECAPTCHA_SITE_KEY: process.env.NUXT_RECAPTCHA_SITE_KEY,
      NUXT_PORT: process.env.NUXT_PORT,
      gtmId: process.env.NUXT_GTM_ID,
      NUXT_PLATFORM_ENABLED: process.env.NUXT_PLATFORM_ENABLED,
      NUXT_PLATFORM_REGISTRATION_ENABLED: process.env.NUXT_PLATFORM_REGISTRATION_ENABLED,
      NUXT_PLATFORM_LOGIN_ENABLED: process.env.NUXT_PLATFORM_LOGIN_ENABLED,
      NUXT_SOCKETIO_SERVER_URL: process.env.NUXT_SOCKETIO_SERVER_URL,
      NUXT_SOCKETIO_SERVER_PORT: process.env.NUXT_SOCKETIO_SERVER_PORT,
      // Paddle Payment Gateway
      paddleEnvironment: process.env.NUXT_PADDLE_ENVIRONMENT || 'sandbox',
      paddleClientToken: process.env.NUXT_PADDLE_CLIENT_TOKEN || '',
      paddleCheckoutEnabled: process.env.NUXT_PADDLE_CHECKOUT_ENABLED === 'true',
    }
  },
})