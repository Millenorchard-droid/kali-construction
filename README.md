# Kali Construction website

Next.js 14, TypeScript. Run with `npm install` then `npm run dev`.

## Where things live
- `lib/content.ts` holds all copy, reviews, FAQs and company details. Edit wording here.
- `app/globals.css` holds the design system. The palette (charcoal, cream, off-white and lime yellow) is defined once in `:root`.
- `components/FinalCta.tsx` is the single CTA layout used on Services, Commercial, About Us and Testimonials.

## Checklist status (22 October 2026 master list)
1. Counter animation: removed with the numbers section (December 2026).
2. About Us: five sections built. Section 4 (Company Information) stays hidden in production until `COMPANY` in `lib/content.ts` is filled in. Confirm the Gas Safe wording before publishing.
3. Our Work: page removed.
4. Testimonials: homepage and Testimonials page share one card component and link through. All names, quotes and photos are sample content (one footnote on the Testimonials page, controlled by `SHOW_PLACEHOLDER_LABELS`). Replace with genuine testimonials and photos before launch, then set the flag to false. /reviews redirects to /testimonials.
5. Footer: single grid, consistent column gaps.
6. How It Works: one number pill top-right per card. Home uses its requested heading and contact links; Services keeps its existing wording.
7. Functionality: nav, mobile menu, forms and filters work. Run a full manual pass before launch.
9. Palette applied. Services and Commercial icons use one shared tile (`components/Icon.tsx`).
10. All four CTAs use the approved wording and layout.

## Forms
Both forms post to `app/api/enquiry/route.ts`. Set in Vercel: `RESEND_API_KEY` and `ENQUIRY_FROM` (sender on a domain verified in Resend), optionally `ENQUIRY_TO` and `ENQUIRY_WEBHOOK_URL` (n8n). With nothing set, the forms offer a pre-filled email.

## Going live on a domain
1. Vercel project, Settings, Domains: add the domain. At the registrar change only the records Vercel shows. **Do not touch MX or TXT records: email runs on Microsoft 365.**
2. Set `NEXT_PUBLIC_SITE_URL` (for example https://www.kaliconstruction.co.uk) and redeploy. Until it is set every page is noindex.
3. Submit `/sitemap.xml` in Google Search Console and create the Google Business Profile.
4. Replace sample testimonials, then set `TESTIMONIALS_ARE_GENUINE = true` in `lib/content.ts`.
