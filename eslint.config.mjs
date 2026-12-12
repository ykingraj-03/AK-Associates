import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Cloudflare (OpenNext / wrangler) build output: generated, and large enough to stall lint.
    ".open-next/**",
    // Sanity Studio: its own package, checked with its own typecheck.
    "studio/**",
    ".wrangler/**",
  ]),
]);

export default eslintConfig;
