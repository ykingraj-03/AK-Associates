# Project status: AK & Associates website

Last updated: 7 December 2026. Repository: github.com/ykingraj-03/AK-Associates (private), branch `main`.

Legend: [x] done · [>] next up · [ ] left to do · (client) needs the client · (you) needs your account or decision

## 1. Discovery and decisions
- [x] Goals set: portfolio, local search ranking (Lucknow), enquiries through a guided chat
- [x] Stack and hosting decided: Next.js, Tailwind, GSAP, Cloudflare Workers via OpenNext, Sanity later, Resend for email
- [x] Design direction: paper, navy, royal blue, gold; Cormorant Garamond, Inter, Pinyon Script
- [x] Scope v1: Home, Projects, Project detail, Studio, Services, Contact, Privacy
- [ ] Brand direction and final palette signed off (client)

## 2. Project setup
- [x] Scaffold, git repository, first commit
- [x] Code on GitHub, private repository
- [x] CI on every push: typecheck, lint, unit tests, build, Playwright browser tests (first run green)
- [x] Preview tooling: dev server, Cloudflare preview (staging and production builds)
- [x] Client demo on GitHub Pages: static build at ykingraj-03.github.io/AK-Associates, chat sends nothing (`.github/workflows/pages.yml`)

## 3. Design and build
- [x] All v1 pages, header, footer, mobile menu (Escape closes it)
- [x] Landing slideshow: crossfade, slow zoom and pan, pause control, reduced-motion still image
- [x] Headline animation, scroll reveals, smooth scrolling
- [x] Guided enquiry chat with consent checkbox, posting to `/api/enquiry`
- [x] Project filtering (all, completed, ongoing)
- [x] UI/UX review fixes: label contrast on dark bands, 24px tap targets, About page layout
- [ ] Favicon, phone home-screen icon
- [x] Image optimisation on Cloudflare (`IMAGES` binding: AVIF/WebP, resized per screen)
- [x] www.akassociates.ac forwards to akassociates.ac (308, `redirects` in `next.config.ts`)
- [>] Sanity: Studio (`studio/`) with projects, services, team, firm details; site reads all four from it (placeholders until filled). Project 8s8cu78a; Studio live at https://ak-associates.sanity.studio. Auto-rebuild on publish is ready (`deploy-preview.yml`), needs Cloudflare token + webhook
- [ ] Admin guide for adding a project

## 4. Quality, SEO and security
- [x] Unit tests (14) and browser tests (8) in CI
- [x] Accessibility: contrast, keyboard menu, tap targets, reduced motion, alt text
- [x] SEO: per-page titles, descriptions, canonical URLs, share previews and image, Lucknow in titles
- [x] Structured data: WebSite, ArchitecturalFirm (area served, services), project CreativeWork, breadcrumbs
- [x] Sitemap, robots (blocked except on production), `/llms.txt` for AI search
- [x] Security headers and Content-Security-Policy, tested on every page and through the chat
- [x] Enquiry API: size limit, validation, honeypot, rate limit, Turnstile, escaped email
- [x] Guarded production build: refuses wrong site URL or missing Turnstile key
- [ ] Lighthouse on mobile: Performance 90+, Accessibility 95+, SEO 100 (after real content)
- [ ] Testing on real phones, Safari and Firefox

## 5. Content (client)
- [ ] Logo, firm name style, story, team names and photos
- [ ] Real address, phone, email, WhatsApp (`src/data/site.ts`)
- [ ] Projects: title, location, year, area, status, brief, materials, 3 to 10 photos each, permission to publish
- [ ] Replace all AI-generated images and remove their captions
- [ ] Final copy for Home, Studio, Services
- [ ] Privacy policy reviewed (DPDP Act)

## 6. Accounts and infrastructure (you, with the client)
- [>] Client preview on akassociates.ac (`npm run cf:deploy:preview`: noindex, chat in demo mode)
- [x] Domain akassociates.ac registered (Hostinger), DNS moved to Cloudflare. Check the registration is in the client's name
- [x] Business email: Hostinger mail (ar@akassociates.ac); MX, SPF, DKIM, DMARC checked in Cloudflare DNS
- [ ] Resend account, sending domain verified; `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM` set as Cloudflare secrets (steps: `docs/enquiry-email-setup.md`)
- [ ] Turnstile site created; site key in `.env.production.local`, secret as a Cloudflare secret (same doc)
- [ ] `.env.production.local` with the real `NEXT_PUBLIC_SITE_URL`

## 7. Launch
- [ ] `npm run cf:preview:prod` checked, then `npm run cf:deploy`
- [>] Custom domain attached via `routes` in `wrangler.jsonc` (HTTPS automatic); production deploy still to come
- [ ] Cloudflare WAF rate-limit rule on `/api/enquiry`, Bot Fight Mode on
- [ ] Real enquiry sent end to end and received by the firm
- [ ] After deploy: robots allows crawling; sitemap and share tags show the real domain
- [ ] Client sign-off

## 8. After launch
- [ ] Google Search Console verified, sitemap submitted
- [ ] Google Business Profile claimed; name, address, phone match the site
- [>] Cloudflare Web Analytics on (no cookies), allowed in the CSP. It has no custom events; add GA4 or Plausible later if enquiry/phone/email click tracking is needed, and mention analytics in the privacy page
- [ ] Uptime monitoring and error tracking
- [ ] Maintenance plan agreed; new projects added regularly (they drive local ranking)

## Next session, in order
1. Client preview on akassociates.ac so the client can review on their phone
2. Favicon and home-screen icon (done: AK monogram; swap for the client logo when it arrives)
3. Collect client content; swap in real details and photos
4. Accounts: domain, email, Resend, Turnstile; then production deploy

Detailed launch items also live in `docs/launch-checklist.md`.
