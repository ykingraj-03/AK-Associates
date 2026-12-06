# Launch checklist

## Content (client)
- [ ] Logo, firm story, team, real address, phone, email, WhatsApp
- [ ] Projects: title, location, year, area, status, brief, materials, 3 to 10 photos each, permission to publish
- [ ] Privacy policy reviewed

## Build
- [ ] Replace placeholders in `src/data/site.ts`, `src/data/projects.ts`, About and Privacy copy
- [ ] Replace every AI-generated image in `public/images/` (hero-1 to hero-4, project covers, studio-process) with the firm's own photos, and remove the "AI-generated design study" captions from `src/data/projects.ts`
- [ ] Connect Sanity (`sanity/README.md`)
- [ ] Fonts, favicon, Open Graph image
- [x] Content-Security-Policy added and tested (dev and production build on Cloudflare preview, Turnstile included)
- [ ] Analytics origins added to the CSP once GA4 or Plausible is chosen

## Accounts and infrastructure
- [ ] Domain registered in the client's name; DNS on Cloudflare
- [ ] Business email (Google Workspace or Zoho) with SPF, DKIM, DMARC
- [ ] Resend account, sending domain verified, `ENQUIRY_TO` / `ENQUIRY_FROM` set
- [ ] Turnstile site created; both keys set
- [ ] Cloudflare Worker deployed; secrets set; custom domain attached; HTTPS forced
- [ ] WAF rate-limit rule on `/api/enquiry`; Bot Fight Mode on
- [ ] `.env.production.local` created with the real `NEXT_PUBLIC_SITE_URL` (https) and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; these are baked in at build time, so deploy only with `npm run cf:deploy` (it sets `NEXT_PUBLIC_ENV=production`)
- [ ] After deploy: `robots.txt` allows crawling, `sitemap.xml` and share tags (`og:url`, `og:image`) use the real domain

## Quality
- [ ] `npm test`, `npm run test:e2e`, `npm run build` green
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+, SEO 100
- [ ] Real enquiry sent end to end and received
- [ ] Tested on real phones, Safari and Firefox

## Search and analytics
- [ ] Google Search Console verified, sitemap submitted
- [ ] Google Business Profile claimed; name, address, phone match the site
- [ ] GA4 or Plausible with events: enquiry sent, phone click, email click
- [ ] Uptime monitor and error tracking

## Handover
- [ ] Admin guide for adding a project; maintenance plan agreed
