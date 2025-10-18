
# Landscaping Website Starter (Next.js 14 + Tailwind)

Fluid, responsive brochure site scaffold for a local landscaping business. Pages: Home, Services, Service Areas, Gallery, Testimonials, Contact (quote form).

## Quick start
```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy (Vercel)
1. Push this repo to GitHub.
2. Import into Vercel → set project to Next.js.
3. Add your domain → enable HTTPS.
4. (Optional) Set `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` in Project Settings.

## Wire the Quote Form
- Edit `app/api/quote/route.ts` and connect to an email service (Resend/SendGrid) or webhook/CRM.
- For spam protection, add hCaptcha or Google reCAPTCHA v3.

## SEO & Analytics
- Titles/meta in `app/layout.tsx`.
- `robots.txt` is in `public/`. Add `sitemap.xml` when content is finalized.
- Verify site in Google Search Console and link GA4.

## Accessibility
- Semantic HTML and focus styles included; keep contrast ≥ 4.5:1 and add alt text for images.

## Customize Branding
- Update colors in `tailwind.config.ts` (`brand` palette) and logo text in `components/Nav.tsx`.
- Replace placeholder text and images under `/public`.

---
Generated on 2025-10-18.
