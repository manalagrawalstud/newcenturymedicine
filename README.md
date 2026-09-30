# New Century Medicine — Website

Production-ready marketing & product-catalogue website for **New Century Medicine**, a
homeopathic medicine manufacturer. Built with **Next.js 14 (App Router)**, **TypeScript** and
**Tailwind CSS**, and ready to deploy on **Vercel**.

## Features

- Home page with hero, brand values and featured products
- Full product catalogue with category filter + search (`/products`)
- Product detail pages with primary (front) image, side/back/box gallery, professional
  descriptions, highlights, SEO metadata and Product JSON-LD
- About Us page built from company information
- Certifications page built from the supplied licenses (AYUSH manufacturing license, GMP-certified
  facility) — no certifications are invented
- Contact page with an enquiry form (also reusable per product) + WhatsApp / email fallbacks
- SEO: per-page titles & meta descriptions, Open Graph, `sitemap.xml`, `robots.txt`
- "Buy on Amazon" buttons ready to enable per product (see below)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, **Add New → Project** and import the repo. Framework preset is auto-detected as
   Next.js — no extra configuration needed.
3. Click **Deploy**.

(Optional) Add your custom domain `newcenturymedicine.com` under **Project → Settings → Domains**.

## Configuration

### Company info & licenses
Edit `src/lib/company.ts`. Placeholders such as license numbers, certificate documents and social
media links are clearly marked and safe to fill in later.

### Products
Edit `src/lib/products.ts`. Each product has its name, form, pack size, description, highlights,
SEO fields and image paths. All content was taken from the supplied packaging; placeholders are
marked with `[ ... ]`.

### "Buy on Amazon" links
Set `amazonUrl` for any product in `src/lib/products.ts`. When a URL is present the button becomes
an active "Buy on Amazon" link; otherwise it shows "coming soon".

### Enquiry form email (optional)
The form at `/contact` posts to `src/app/api/contact/route.ts`, which logs enquiries by default
(visible in Vercel logs) so it works with no setup. To receive enquiries by email, follow the
commented instructions in that file (example uses [Resend](https://resend.com)) and set the
`RESEND_API_KEY` and `CONTACT_TO_EMAIL` environment variables in Vercel.

## Images

All product photos and the logo live in `public/` (`public/logo.png`,
`public/products/<slug>/...`). Replace any file in place to update an image.

## Disclaimer

Product information is taken from packaging and is for informational purposes. These are
homeopathic medicines — labels should be read carefully and products used as directed by a
qualified physician.
