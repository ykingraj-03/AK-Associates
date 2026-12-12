// Studio settings. The project ID is public (it appears in every image URL), so it has a default here;
// SANITY_STUDIO_PROJECT_ID / SANITY_STUDIO_DATASET in studio/.env override it.
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "8s8cu78a";
export const dataset = process.env.SANITY_STUDIO_DATASET || "production";
