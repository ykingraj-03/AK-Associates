# AK & Associates website

Next.js, TypeScript, Tailwind, GSAP and Lenis. Hosted on Cloudflare Workers. See `CLAUDE.md` for decisions, conventions and workflow, and `docs/launch-checklist.md` for launch tasks.

## First run (Windows)
```powershell
cd "D:\Claud workss\AK associates\ak-associates-site"
npm install
copy .env.example .env.local
npm run dev
```
Open http://localhost:3000. With no email keys set, enquiries are printed in the terminal.

## Deploy
```powershell
npx wrangler login
# once: create .env.production.local with NEXT_PUBLIC_SITE_URL=https://<domain> and NEXT_PUBLIC_TURNSTILE_SITE_KEY=<key>
npm run cf:preview:prod   # production build, checked locally
npm run cf:deploy
```
Set secrets with `npx wrangler secret put RESEND_API_KEY` (and `ENQUIRY_TO`, `ENQUIRY_FROM`, `TURNSTILE_SECRET_KEY`).
