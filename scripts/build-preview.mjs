// Client-preview build for Cloudflare. Used by `npm run cf:deploy:preview`.
//
// Puts the site on the real domain before launch, while the content is still placeholder:
// - NEXT_PUBLIC_ENV=preview, so robots.txt blocks crawlers and every page is noindex.
// - NEXT_PUBLIC_DEMO=true, so the chat runs through but sends nothing.
// Switch to `npm run cf:deploy` (production) only once the client's real content is in.
import { spawnSync } from "node:child_process";

const siteUrl = (process.env.PREVIEW_SITE_URL ?? "https://akassociates.ac").replace(/\/+$/, "");

console.log(`Client-preview build for ${siteUrl} (not indexed, chat in demo mode)`);
const result = spawnSync("npx", ["opennextjs-cloudflare", "build"], {
  stdio: "inherit",
  shell: true, // needed on Windows to run npx
  env: {
    ...process.env,
    NODE_ENV: "production",
    NEXT_PUBLIC_ENV: "preview",
    NEXT_PUBLIC_DEMO: "true",
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
});
process.exit(result.status ?? 1);
