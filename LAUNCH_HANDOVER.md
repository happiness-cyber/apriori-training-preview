# Apriori launch handover — brochure site, no Stripe

**Status:** Preparation only. Do not change the live nameservers, DNS records, or production hosting until a coordinated cutover is approved. The current service is `apriori-training-preview.onrender.com`; the intended canonical domain is `www.apriori.co`.

## Live scope for first release
- Pages and 2027 seminar schedule, pricing, subsidies, informational pages, privacy notice and contact information.
- Visitors can express interest by opening an email to `info@apriori.co` or calling Apriori. There are **no online bookings, card payments, or database-stored visitor submissions** on the public host.
- The admin interface and preview content are not exposed through `www.apriori.co`.
- Newsletter subscription must remain inactive until the Brevo sender, list, double-opt-in template, settings and end-to-end testing are confirmed. Never suggest the newsletter is working before these tests.
- Stripe stays entirely out of scope until a separate authorized workstream.

## DNS handover (nameserver change only)
1. Obtain a complete export from the current authoritative DNS operator, including **A, AAAA, CNAME, MX, TXT (SPF, DKIM, DMARC, domain verification), CAA, SRV and any other records**; identify which services depend on each. Confirm whether DNSSEC DS records exist at the registrar and how they will be handled.
2. With authorized Cloudflare account access, add `apriori.co` as a zone, carefully verify/import all records and check the new zone against the old one (including mail, any subdomains, and third-party services). Never guess email DNS records.
3. At Cloudflare configure the site's website records using **two CNAME records** (Render's published Cloudflare recommendation): `@` -> `apriori-training-preview.onrender.com` and `www` -> `apriori-training-preview.onrender.com`. Set both to **DNS only** (grey cloud/unproxied) initially so Render can complete verification and SSL issuance. Set Cloudflare SSL/TLS to Full according to the provider guide. After Render issues a valid certificate, consider Full (strict) and proxying only after a separate check. Avoid conflicting A/AAAA/CNAME, and confirm any required Render records in the dashboard before the cutover.
4. Add `www.apriori.co` to **Render > Apriori service > Settings > Custom Domains** before DNS cutover. Render generally adds the root domain as a redirect when adding www. Verify custom domain slots and any charges before proceeding.
5. On cutover day, have the registrar owner switch only the **two authoritative nameservers supplied for this specific Cloudflare zone**, and address registrar DNSSEC delegation/DS records according to the pre-agreed plan. Never provide guessed or generic nameservers.
6. Verify public DNS propagation, HTTPS certificate at Render, apex-to-www redirect, key pages, robots/sitemap and old-path redirects; verify inbound/outbound email and SPF/DKIM/DMARC.
7. Keep the previous site and DNS snapshot for rollback until final acceptance.

## Hosting and readiness
- Service: `srv-dbq6suk9v7es73fn2pj0` in Render workspace `tea-dbk9k5ss728c73chbqug`; GitHub: `happiness-cyber/apriori-training-preview` branch `main`.
- The current service is **Render Free** with manual deployment. Do not silently purchase an upgrade.
- Current SQLite default path `/tmp/apriori` is **ephemeral**. The first public brochure release cannot safely collect registrations/enquiries into that database. Public routes must stay informational and use email/phone only. Before enabling admin-managed registrations or payments, provision an approved persistent data store plus backups and restoration tests.
- Basic security: public HTTPS, security headers, production canonical URLs, sitemap/robots and noindex on preview.
- No live data should be entered through the staging admin or its preview forms.
- Before first real newsletter campaign: verify Brevo API/DOI or approved native Brevo form using an authorized test mailbox, and update the privacy notice if the data flow changes.

## Smoke tests before cutover
- Run `npm run check:launch` against current catalogue.
- Home, `/seminars`, all 47 seminar detail links and category routes respond correctly on both desktop and mobile.
- Check unusual durations and fees: 14-hour Advanced Excel; 30-hour Greek & English; 84-hour Lifelong Learning Trainer.
- Confirm all payment buttons are absent/disabled and intent paths use mailto rather than storing data.
- `robots.txt` disallows preview, and production `sitemap.xml` lists public pages only.
- Legacy URLs redirect as mapped in `launchRoutes`; any unknown paths return 404.
- Recheck actual outgoing/incoming mail after nameserver change.

## Remaining dependencies
- Full live DNS export / nameserver access from authorized administrator.
- Authorized Cloudflare account for staging the DNS zone and generating assigned nameservers.
- Render Custom Domains setup (requires dashboard access; not available in the connected Render action list).
- Decide/approve paid Render production hosting and persistent database **if** future live admin, registrations or payments are needed.
- Brevo production credentials/list/DOI template and verified sender, plus end-to-end confirmation.
- Final human signoff for content and GDPR/privacy.
