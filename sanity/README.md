# Connecting Sanity (CMS), later step

Not wired yet, because there is no real content. Until then `src/lib/projects.ts` serves placeholder data.

Steps when content is ready (do these with Claude Code, one commit each):
1. Create a project at sanity.io; note the project ID and dataset. Fill `NEXT_PUBLIC_SANITY_PROJECT_ID` / `_DATASET`.
2. Add a Studio (`/studio` route or a separate hosted Studio) using `schemas/project.ts`.
3. Replace the bodies of `getProjects` / `getProject` in `src/lib/projects.ts` with GROQ queries via `next-sanity`; keep the `Project` type and the return shape unchanged.
4. Map Sanity image URLs through `@sanity/image-url`; `cdn.sanity.io` is already allowed in `next.config.ts`.
5. Set up a revalidate webhook so publishing in the Studio updates the site.
