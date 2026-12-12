// Studio settings from studio/.env (see .env.example). Sanity exposes SANITY_STUDIO_* to the Studio.
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "missing-project-id";
export const dataset = process.env.SANITY_STUDIO_DATASET || "production";
