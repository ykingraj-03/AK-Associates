# Content admin (Sanity Studio)

Where the firm edits the website's content: firm details, projects, services, team.
Its own package (own `node_modules`); the website reads the published content through `src/lib/sanity.ts`.

## One-time setup (after the Sanity project exists)
1. In this folder, copy `.env.example` to `.env` and fill `SANITY_STUDIO_PROJECT_ID`.
2. In the site folder, set `NEXT_PUBLIC_SANITY_PROJECT_ID` (and `NEXT_PUBLIC_SANITY_DATASET=production`) in `.env.local`, and for live builds in `.env.production.local`.
3. sanity.io/manage → API → CORS origins: `http://localhost:3333` and `https://akassociates.ac`, with credentials.
4. `npm install`, then `npm run dev` → http://localhost:3333 to try it.
5. `npm run deploy` publishes the Studio to https://ak-associates.sanity.studio (log in with the Sanity account). Invite editors in sanity.io/manage → Members.

## What is wired to the website
| Studio section | On the website |
|---|---|
| Projects | Projects page, project pages, home page, sitemap, llms.txt |
| Firm details | Footer, Contact page (plus hours, WhatsApp, Maps link when filled), Studio page text, structured data, enquiry error message |
| Services | Home page, Services page, structured data, llms.txt |
| Team | Studio page (photo, name, role, qualification, one line) |

The firm name, page titles and meta descriptions stay in `src/data/site.ts` (SEO, changed with the developer).

## How changes reach the site
The site is static: content is read when it is built. After publishing in the Studio, redeploy
(`npm run cf:deploy:preview` now, `npm run cf:deploy` once live). An automatic rebuild on publish
(Sanity webhook → GitHub Action → deploy) is a later step.

Without a project ID, or while the Studio has no projects, previews show the placeholder projects;
a production build shows only what is published.
