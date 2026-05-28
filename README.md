# Youngster Fitness Hub

Premium cinematic fitness website for **Youngster Fitness Hub** built with Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- Sticky animated glass navbar with mobile hamburger menu
- Cinematic full-screen hero with real client gym imagery, parallax, counters, glow effects, and scroll indicator
- Animated about, services, premium pricing, BMI calculator, gallery, testimonials, branches, CTA, contact, and footer
- Premium masonry-grid gallery with fullscreen lightbox preview and motion transitions
- Google Maps embeds for Chandansar and Gaskopri branches
- Click-to-call phone links and floating WhatsApp CTA
- Real enquiry delivery via FormSubmit to `rishabmishra054@gmail.com`
- SEO metadata, Open Graph tags, robots, sitemap, and JSON-LD schema
- Responsive layouts for mobile, tablet, laptop, and desktop
- Production-ready folder structure with reusable components and shared data

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```txt
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    sections/
    site/
    ui/
  data/
    site.ts
  lib/
    animations.ts
    utils.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm run start
```

## Deployment

Deploy directly to Vercel:

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Keep the default Next.js build command: `npm run build`.
4. Set the production domain in `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` if replacing `youngsterfitnesshub.com`.

## Content Updates

Most business content lives in [src/data/site.ts](src/data/site.ts):

- Navigation
- Prices
- Services
- Branch addresses and map links
- Gallery images
- Testimonials
- Phone and WhatsApp links

Client photos are served from:

- [public/photos](D:/GYM/public/photos)

## Enquiry Form Setup

The contact form posts directly to FormSubmit (no backend required):

- Endpoint: `https://formsubmit.co/rishabmishra054@gmail.com`
- Hidden fields enabled:
  - `_captcha=false`
  - `_subject=New Youngster Fitness Hub Enquiry!`
  - `_template=table`
