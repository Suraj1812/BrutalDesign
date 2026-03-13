# Brutal Design

A production-ready Next.js App Router starter for loud neobrutal landing pages.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- `next/font/local`
- Motion for React
- Lucide React
- Radix UI primitives
- React Hook Form + Zod

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Create a local environment file from `.env.example` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=
YANDEX_VERIFICATION=
YAHOO_SITE_VERIFICATION=
```

Use your production domain so canonical URLs, sitemap output, robots metadata, and social metadata all point to the right host.
Add verification values when you connect Google Search Console, Bing Webmaster Tools, Yandex, or Yahoo.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

Or run the full validation chain:

```bash
npm run validate
```

## What is included

- Self-hosted fonts via `next/font/local`
- Shared design tokens for colors, borders, and shadows
- Reusable UI building blocks and homepage sections
- Accessible FAQ accordion and mobile navigation
- Validated contact form with server-side schema checks
- SEO-ready metadata, manifest, sitemap, robots, and social images
- GitHub Actions CI for lint, typecheck, and production build

## Deployment

This project is set up to deploy cleanly on Vercel. Set `NEXT_PUBLIC_SITE_URL` in your production environment before launch.
