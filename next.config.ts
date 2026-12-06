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
// - Analytics (GA4 or Plausible): add its script/connect origins when chosen.
const TURNSTILE = "https://challenges.cloudflare.com";
const SANITY_CDN = "https://cdn.sanity.io";

const csp = [
  "default-src 'self'",
  // 'unsafe-eval' only in dev: React uses eval for server error stacks there.
  `script-src 'self' 'unsafe-inline' ${TURNSTILE}${isDev ? " 'unsafe-eval'" : ""}`,
  // Inline styles come from next/image, next/font and GSAP.
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${SANITY_CDN}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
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
};

export default nextConfig;
