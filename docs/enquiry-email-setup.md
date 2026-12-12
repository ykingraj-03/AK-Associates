# Enquiry email and spam protection: setup

The enquiry chat sends each enquiry by email through **Resend**, and **Cloudflare Turnstile** stops bots.
Both are free at this site's volume. Until they are set up, the live site refuses enquiries with
"Please call <phone>", and the preview runs the chat in demo mode.

Current mail for the domain: **Hostinger business mail** (`ar@akassociates.ac`). Its records in Cloudflare DNS
(MX `mx1`/`mx2.hostinger.com`, SPF `include:_spf.mail.hostinger.com`, DKIM `hostingermail-a/b/c`, DMARC) were
checked on 13 Dec 2026 and are correct. Resend sends from its own `send.` subdomain, so it does not touch them.

## 1. Resend (sends the enquiry emails)
1. Sign up at resend.com with the firm's account.
2. **Domains > Add domain**: `akassociates.ac`. Pick the region closest to India offered.
3. Resend lists about four DNS records (a DKIM `TXT` at `resend._domainkey`, and an `MX` and `TXT` at `send`).
   Add each one in Cloudflare > akassociates.ac > DNS > Records, **Proxy status: DNS only**, values copied exactly.
   Do not edit the existing root SPF or MX records.
4. Back in Resend, click **Verify**. It usually turns green within minutes.
5. **API Keys > Create**: name `website`, permission **Sending access**, domain `akassociates.ac`.
   Copy the key once; it is shown only once. Do not paste it into chat, email or code.

## 2. Turnstile (spam check in the chat)
1. Cloudflare dashboard > **Turnstile > Add widget**.
2. Name `AK website`, hostnames `akassociates.ac` and `www.akassociates.ac`, mode **Managed**.
3. You get a **site key** (public) and a **secret key** (private).

## 3. Put the values in place (run in the project folder)
Secrets go to Cloudflare, never into a file in the repo. Each command asks for the value:

```powershell
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put ENQUIRY_TO
npx wrangler secret put ENQUIRY_FROM
```

- `ENQUIRY_TO`: `ar@akassociates.ac` (several addresses: separate with commas)
- `ENQUIRY_FROM`: `AK & Associates Website <enquiries@akassociates.ac>` (any name at the verified domain;
  replies go to the visitor's email automatically)

The public values go in `.env.production.local` (git-ignored), used by `npm run cf:deploy`:

```
NEXT_PUBLIC_SITE_URL=https://akassociates.ac
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site key>
NEXT_PUBLIC_SANITY_PROJECT_ID=<Sanity project ID>
NEXT_PUBLIC_SANITY_DATASET=production
```

## 4. Test before launch
`npm run cf:preview:prod`, open the chat, send an enquiry with your own phone number, and check it arrives at
`ar@akassociates.ac` (also check spam the first time). Then `npm run cf:deploy`.

## At launch (Cloudflare dashboard)
- Security > WAF > Rate limiting rules: one rule for URI path `/api/enquiry`, per IP, with the lowest request
  count the plan offers and action Block. (The free plan allows one rule with fixed short periods; the site also
  limits each IP itself.)
- Security > Bots: turn on **Bot Fight Mode**.
- Optional: raise DMARC from `p=none` to `p=quarantine` once both Hostinger and Resend mail pass for a few weeks.
