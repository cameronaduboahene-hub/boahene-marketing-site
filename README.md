# Boahene Marketing website

Static, SEO-first site: 23 pages generated from `content.mjs` and `articles.mjs` by `build.mjs`, plus one serverless function (`api/inquiry.js`) for the contact form.

## Edit and build

- Change copy in `content.mjs` (services, industries, FAQs, contact email) or `articles.mjs` (guides).
- Run `node build.mjs`. Output goes to `dist/`. No npm install needed.
- Preview locally: `npx serve dist` (the contact form needs Vercel to run).

## Deploy to Vercel

From this folder on your computer:

```bash
npx vercel deploy --prod
```

Accept the defaults; `vercel.json` already sets the build command and output folder. Or push the folder to GitHub and import it at vercel.com/new.

## Before launch (required)

1. **Real email.** Replace `hello@boahenemarketing.com` in `content.mjs` (it is a placeholder).
2. **Form delivery.** In Vercel → Project → Settings → Environment Variables, set either:
   - `INQUIRY_WEBHOOK_URL`: a Zapier "Catch Hook" (or Make, or Google Apps Script) URL that emails you and logs to a sheet, or
   - `RESEND_API_KEY` and `INQUIRY_TO` (and optionally `INQUIRY_FROM`) to email via resend.com.
   Until one is set, the form tells visitors to email you instead.
3. **Domain.** Add your domain in Vercel, then set `SITE_URL=https://yourdomain.com` as an environment variable and redeploy, so canonical links, the sitemap and structured data use it.

## SEO checklist after launch

1. Google Search Console: verify the domain and submit `https://yourdomain.com/sitemap.xml`.
2. Bing Webmaster Tools: import from Search Console.
3. Google Business Profile: create a service-area business profile (hide the street address), category "Website designer" or "Internet marketing service", link to the site.
4. Reviews: ask every client for a Google review. Never buy or fake reviews.
5. Add real social profile URLs to `SITE.social` in `content.mjs` (they feed the `sameAs` structured data).
6. Publish a new guide in `articles.mjs` every few weeks; helpful content is what earns rankings over time.
7. Replace concept portfolio items with real client work (with permission) as you get it.

## What is built in

- One page per service and per industry, each targeting the phrases customers search ("HVAC website design", "website redesign services").
- Unique titles, meta descriptions, canonical URLs, Open Graph and Twitter cards on every page.
- Structured data: ProfessionalService, WebSite, Service, FAQPage, BreadcrumbList, BlogPosting.
- `sitemap.xml`, `robots.txt`, `llms.txt`, web manifest, favicons.
- Fast pages: no framework, compressed WebP images, videos load only when visible, long-lived asset caching with versioned CSS/JS.
- Accessible: skip link, keyboard menus, labelled form fields, reduced-motion support, pausable hero video.
