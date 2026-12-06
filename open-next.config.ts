import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default config: no incremental cache override yet. Add R2/KV caching here
// only if pages move from static to revalidated (see CLAUDE.md).
export default defineCloudflareConfig();
