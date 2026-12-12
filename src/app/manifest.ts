import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Web app manifest: name and icon when the site is saved to a phone's home screen.
// Icon paths are relative to the manifest, so they also work under the GitHub Pages base path.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: ".",
    display: "browser",
    background_color: "#f5f2ec",
    theme_color: "#0e1f5c",
    icons: [
      { src: "icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
