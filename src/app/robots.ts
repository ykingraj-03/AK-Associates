import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Built once at build time (also required by the GitHub Pages static export).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Block everything on non-production deployments so staging is never indexed.
  const isProduction = process.env.NEXT_PUBLIC_ENV === "production";
  return isProduction
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${site.url}/sitemap.xml` }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
