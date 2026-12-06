// Production build for Cloudflare. Used by `npm run cf:deploy` and `npm run cf:preview:prod`.
//
// NEXT_PUBLIC_* values are baked into the build, not read at runtime, so the live
// site must be BUILT with production values. Put them in .env.production.local
// (git-ignored; Next reads it before .env.local for production builds) or set them
// in the shell / CI. This script refuses to build if they are missing or wrong,
// and forces NEXT_PUBLIC_ENV=production so robots.txt allows indexing.
import { spawnSync } from "node:child_process";
import nextEnv from "@next/env";

process.env.NODE_ENV = "production";
const { combinedEnv } = nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error: console.error });

const problems = [];
const siteUrl = (combinedEnv.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");
let parsed;
try {
  parsed = new URL(siteUrl);
} catch {
  /* reported below */
}
if (!parsed) {
  problems.push("NEXT_PUBLIC_SITE_URL is not set to a full URL (for example https://akassociates.in).");
} else {
  if (parsed.protocol !== "https:") problems.push(`NEXT_PUBLIC_SITE_URL must use https (got ${siteUrl}).`);
  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(parsed.hostname) || parsed.hostname.endsWith(".localhost")) {
    problems.push(`NEXT_PUBLIC_SITE_URL points at a local address (${siteUrl}); set the real domain.`);
  }
  if (/(^|\.)example\.(com|org|net)$/.test(parsed.hostname)) {
    problems.push(`NEXT_PUBLIC_SITE_URL is still the placeholder (${siteUrl}).`);
  }
}
if (!combinedEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
  problems.push("NEXT_PUBLIC_TURNSTILE_SITE_KEY is empty; the enquiry form must have spam protection on the live site.");
}

if (problems.length) {
  console.error("\nProduction build stopped:\n" + problems.map((p) => `  - ${p}`).join("\n"));
  console.error("\nAdd the values to .env.production.local (see .env.example), then run this again.\n");
  process.exit(1);
}

console.log(`Production build for ${siteUrl} (NEXT_PUBLIC_ENV=production)`);
const result = spawnSync("npx", ["opennextjs-cloudflare", "build"], {
  stdio: "inherit",
  shell: true, // needed on Windows to run npx
  env: { ...process.env, NEXT_PUBLIC_ENV: "production", NEXT_PUBLIC_SITE_URL: siteUrl },
});
process.exit(result.status ?? 1);
