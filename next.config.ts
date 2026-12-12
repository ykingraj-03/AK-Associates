import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Content-Security-Policy. Static-friendly variant from the Next.js CSP guide
// (node_modules/next/dist/docs/app/guides/content-security-policy.md): no nonces,
// because nonces force every page to render per request and the site is static
// on Cloudflare. Inline scripts stay allowed (Next.js streams page data in inline
// scripts); scripts, frames and connections from any other origin are blocked.
//
// Third-party origins, one place to add more:
// - Cloudflare Turnstile (enquiry chat spam check): script + iframe.
// - Sanity image CDN: images, once the CMS is connected.
// - Cloudflare Web Analytics: Cloudflare injects its beacon script, which reports back to cloudflareinsights.com.
const TURNSTILE = "https://challenges.cloudflare.com";
const CF_ANALYTICS_SCRIPT = "https://static.cloudflareinsights.com";
const CF_ANALYTICS_REPORT = "https://cloudflareinsights.com";
const SANITY_CDN = "https://cdn.sanity.io";

const csp = [
  "default-src 'self'",
  // 'unsafe-eval' only in dev: React uses eval for server error stacks there.
  `script-src 'self' 'unsafe-inline' ${TURNSTILE} ${CF_ANALYTICS_SCRIPT}${isDev ? " 'unsafe-eval'" : ""}`,
  // Inline styles come from next/image, next/font and GSAP.
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${SANITY_CDN}`,
  "font-src 'self'",
  `connect-src 'self' ${CF_ANALYTICS_REPORT}${isDev ? " ws: wss:" : ""}`,
  `frame-src ${TURNSTILE}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

// Security headers applied to every route.
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// One address for search engines: www.<domain> forwards permanently to <domain>,
// keeping the path. Taken from NEXT_PUBLIC_SITE_URL at build time; skipped when
// that is unset or local (dev, CI). Both hostnames are attached in wrangler.jsonc.
function wwwRedirects() {
  let host: string;
  try {
    host = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "").hostname;
  } catch {
    return [];
  }
  if (!host.includes(".") || host.startsWith("www.")) return [];
  return [
    {
      source: "/:path*",
      has: [{ type: "host" as const, value: `www.${host}` }],
      destination: `https://${host}/:path*`,
      permanent: true,
    },
  ];
}

const nextConfig: NextConfig = {
  // NOTE: create-next-app enabled `cacheComponents` and `partialPrefetching`.
  // They are switched off for now: the site is mostly static and we want the
  // simplest possible behaviour on Cloudflare (OpenNext). Revisit after launch.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return wwwRedirects();
  },
};

// Client demo on GitHub Pages (.github/workflows/pages.yml), switched on by
// GITHUB_PAGES_DEMO=true. Pages only serves static files under /<repo>/, so the
// demo is a static export with a base path: no headers (Pages cannot send them),
// no /api/enquiry (the workflow removes it; the chat shows a demo message), and
// images served as-is through a loader that adds the base path.
// The real site is never built this way; it deploys to Cloudflare.
const isPagesDemo = process.env.GITHUB_PAGES_DEMO === "true";

const pagesDemoConfig: NextConfig = {
  ...nextConfig,
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/static-image-loader.ts" },
  headers: undefined,
  redirects: undefined,
};

export default isPagesDemo ? pagesDemoConfig : nextConfig;
