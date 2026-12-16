# Smart Packaging Solutions — production maintenance

Canonical domain: https://www.smartpackagingsolutions.in/ (Wix DNS; Vercel production).
Keep the existing root-to-www redirect. Do not replace working A/CNAME or nameserver records.

## Included in source
- Build-time static HTML for every public page, plus a genuine custom 404. The interactive React site loads on top of the prerendered content; no framework migration.
- Unique titles/descriptions, canonical URLs, Open Graph, X card, absolute sitemap, robots directive and optional llms.txt index.
- LocalBusiness, WebSite, WebPage, contact/about, breadcrumbs and visible FAQ structured data. No fabricated reviews, prices, ratings, service guarantees or certificates.
- Dedicated 1200 x 630 JPEG sharing card, favicon ICO/PNG, Apple touch icon and web manifest using the existing SPS logo.
- Restrictive script CSP, frame protection, HSTS, referrer and permissions policies. Inline styles remain allowed for the existing animation and 3D interface. Test changes to policy whenever a new integration is added.
- Enquiry field limits and transparent WhatsApp handoff. No enquiry database is added and no messages are sent automatically.
- Keyboard skip link, FAQ disclosure, existing responsive layouts, privacy information and client-side metadata updates.
- Optional Vercel Analytics, off by default until owner enables it. Events carry only an action name, and query strings and fragments are stripped from page URLs.
- Build runs automated assertions for route HTML, metadata, structured data, sitemap, icons and 404. Run npm audit before release, and npm ci / npm run build after dependency changes.

## Owner-account actions (not possible with repository access alone)
1. Verify Google Search Console Domain property using the owner account, or URL-prefix property for the canonical www HTTPS address. Submit https://www.smartpackagingsolutions.in/sitemap.xml; inspect important URLs and request indexing.
2. Verify Bing Webmaster Tools; submit the same sitemap. Claim/verify Google Business Profile with the client's approval; check name, address, hours and phone against actual operations.
3. If Vercel Analytics is desired, enable Web Analytics in the correct project and set VITE_ENABLE_VERCEL_ANALYTICS=true in the production environment. Confirm the applicable Vercel plan and privacy notice. Set VITE_ENABLE_VERCEL_CUSTOM_EVENTS=true only if custom events are available under the plan and wanted by the site owner. Redeploy; inspect real analytics and conversion events with consent/notice as appropriate. No account or plan settings are changed by code alone.
4. Confirm the privacy notice, business contact details and actual data-handling/retention practices with the business owner. Add commercial terms only when accurate policies have been supplied.
5. Verify link preview in WhatsApp using a test chat, and refresh social preview caches via the applicable platform if necessary. Previews and SEO/AI visibility are not guaranteed.
6. Review live performance and Core Web Vitals in Search Console/PageSpeed; monitor real-user data after traffic arrives.
7. Confirm registered domain renewal, SSL, Vercel plan suitable for commercial use, owner access and recovery details.
