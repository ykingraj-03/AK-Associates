# AK & Associates website

Marketing and portfolio site for an architecture firm. Goals: present completed and ongoing projects, rank well in local search (Lucknow and the wider region), and capture enquiries through a guided chatbot that emails the firm the visitor's details.

@AGENTS.md

## Decisions already made (do not revisit without asking)
- Start fresh; the old FORM / FIELD prototype is reference for taste only, no code is reused.
- Hero: animated typography and masked image reveals (GSAP). **No Three.js** in v1.
- Design: minimal, classic, calm. Warm paper background, deep navy ink text, **royal blue** (`bg-royal`, `bg-royal-deep`) for buttons and dark bands, **gold** accents (`text-gold` on light, `text-gold-bright` on dark blue). Display serif (Cormorant Garamond), body Inter, script accent (Pinyon Script) used sparingly. Avoid monochrome greys and heavy green. Gold is for accents, lines and large text only, never small body text on light backgrounds (contrast).
- Scope v1: English only, pages Home, Projects, Project detail, Studio (about), Services, Contact, plus Privacy.
- Chatbot: **guided flow only** (no AI/LLM). Enquiry goes by **email only** (Resend). No database in v1.
- Content: headless CMS (**Sanity**). Studio in `studio/` (own package, see its README). When `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, projects come from Sanity through `src/lib/projects.ts`, and firm details, services and team through `getSite()` in `src/lib/content.ts`; otherwise the placeholders in `src/data/`. Pages read only through those two files.
- Hosting: **Cloudflare Workers** via `@opennextjs/cloudflare`. Source on GitHub.
- All firm details and copy are PLACEHOLDERS (`src/data/site.ts`, page copy, privacy draft) until the client supplies real content.

## Commands
```
npm run dev          # local dev at http://localhost:3000
npm run typecheck    # tsc, run `npx next typegen` first if route types are stale
npm run lint
npm test             # vitest unit tests (tests/unit)
npm run test:e2e     # playwright (tests/e2e); first run: npx playwright install
npm run build        # production build
npm run cf:preview       # staging build on the Cloudflare runtime locally (robots.txt blocks crawlers)
npm run cf:preview:prod  # production build, run locally, to check before deploying
npm run cf:deploy        # production build and deploy (needs `wrangler login` and .env.production.local)
npm run cf:deploy:preview  # client preview on akassociates.ac: noindex, chat in demo mode (until real content is in)
```
Domain: akassociates.ac (registered at Hostinger, DNS on Cloudflare). The Worker serves it and www via `routes` in `wrangler.jsonc`.
NEXT_PUBLIC_* values are fixed at build time. `cf:deploy` reads `.env.production.local`, refuses to build if `NEXT_PUBLIC_SITE_URL` is missing, local or a placeholder or `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is empty, and forces `NEXT_PUBLIC_ENV=production` (`scripts/build-production.mjs`). Never deploy the output of `cf:build` / `cf:preview`.

Windows: use PowerShell or the VS Code terminal. Node 22 or newer.

## Structure
```
src/app/                 routes (App Router); api/enquiry/route.ts is the only API
src/components/          Header, Footer, ChatWidget, Reveal, HeroTitle, SmoothScroll, ProjectCard/Grid, JsonLd
src/data/                site.ts (firm details), projects.ts (placeholder content)
src/lib/                 projects.ts (data access layer), sanity.ts (CMS client + mapping), enquiry.ts (zod schema, shared client and server)
studio/                  Sanity Studio (content admin), own package.json; `npm run dev` there
tests/unit, tests/e2e    vitest and playwright
docs/                    decisions and launch checklist
```

## Conventions
- TypeScript strict; no `any`. Server Components by default; `"use client"` only where needed (animation, chat, filters, header menu).
- Next.js in this repo is a NEWER major version than most training data. Read the relevant file in `node_modules/next/dist/docs/` before using a Next API (see AGENTS.md). Route props use the global `PageProps<"/route">` / `LayoutProps<"/">` helpers; `params` is a Promise.
- Styling: Tailwind v4 with the tokens in `src/app/globals.css` (`bg-paper`, `text-ink`, `text-ink-soft`, `border-line`, `bg-royal`, `bg-royal-deep`, `text-gold`, `text-gold-bright`, `font-serif`, `font-script`). Do not hard-code hex colours in components.
- Motion: every animation must respect `prefers-reduced-motion` and leave content visible without JS. Animate transform/opacity/clip-path only.
- Images: use `SafeImage` (wraps `next/image`, falls back to a placeholder if the file is missing) with explicit `sizes` and meaningful `alt`. Photos live in `public/images/` (see its README for exact filenames). Real site photos are never mixed with renders without labelling. Stock photos are for design review only and must be replaced before launch; never present them as the firm's own projects.
- Copy: plain, concrete, no hype, no emoji. No em dashes.
- Add a page = add metadata (title, description, canonical), an entry in `src/app/sitemap.ts`, and a link from nav or footer if it should be reachable.

## Security rules (non-negotiable)
- No secrets in the repo or in `NEXT_PUBLIC_*` variables except the Turnstile site key. `.env.local` is git-ignored; `.env.example` lists every variable.
- `/api/enquiry` is the single write path: keep size limit, zod validation, honeypot, rate limit, Turnstile and HTML-escaped email. Never log full enquiry bodies in production.
- Cloudflare: add a WAF rate-limit rule on `/api/enquiry` and enable Bot Fight Mode at launch.
- Security headers and the Content-Security-Policy are in `next.config.ts` (static-friendly, no nonces; only Cloudflare Turnstile and Cloudflare Web Analytics are allowed as outside origins). Adding analytics or any third-party script means adding its origins there, then checking the browser console for CSP violations on every page and through the chat. `tests/unit/csp.test.ts` guards the policy.
- Privacy page and the chat consent checkbox are required because personal data is collected (India DPDP Act). The privacy text is a DRAFT.

## SEO rules
- One `<h1>` per page, unique title and description, canonical URL, JSON-LD (ArchitecturalFirm in layout, CreativeWork per project).
- `robots.txt` blocks everything unless `NEXT_PUBLIC_ENV=production`. Staging must never be indexed.
- Project pages are the ranking engine: each needs location, year, area, brief, materials and 3+ images with alt text.
- At launch: Google Business Profile, Search Console, sitemap submission, GA4 (or Plausible) with conversion events for enquiry sent, phone click, email click.

## Definition of done (every change)
1. `npm run typecheck && npm run lint && npm test && npm run build` all pass.
2. Checked in the browser at mobile and desktop widths; keyboard navigation works.
3. New behaviour has a test, or a stated reason it does not.
4. No new placeholder passed off as real content; no secrets; small, focused commit.

## How to work with Claude Code on this project
**Use Claude Code for:** building and changing pages and components, wiring Sanity, writing tests, fixing build/lint/type errors, reviewing security and accessibility, writing CI and the deploy config, refactors across several files, and debugging with logs.
**Do not use it for:** choosing brand direction, writing real firm copy without the client's facts, collecting photos, domain/DNS/payment/account steps, final client sign-off, real-device checks.

Efficient usage:
- Work in small vertical slices, one goal per session. Start a new session (`/clear`) between unrelated tasks; use `/compact` when a long session drifts.
- Use plan mode (Shift+Tab) for anything touching more than 3 files; approve the plan, then implement.
- Be specific: name the file, the behaviour and the acceptance check ("add a Materials field to Project, show it on the detail page, update the schema and a test").
- Let it run the checks itself (`typecheck`, `lint`, `test`, `build`) and fix failures, instead of pasting errors back by hand.
- Keep this file short and current. Put long reference material in `docs/` and mention it here rather than pasting it.
- Use a cheaper/faster model for mechanical edits (copy changes, renames) and the strongest model for architecture, security review and hard debugging.
- Commit after every working slice so any step can be rolled back.

## Open items before launch
See `docs/project-status.md` (whole lifecycle: done, next, left), `docs/launch-checklist.md` and `docs/enquiry-email-setup.md` (Resend, Turnstile, secrets).
