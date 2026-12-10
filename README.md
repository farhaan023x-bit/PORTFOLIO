# Farhan Iqbal Hussain — Personal Portfolio

A high-contrast, editorial portfolio website for **Farhan Iqbal Hussain** (B.Tech CSE undergraduate seeking Software Engineering / Full-Stack internships), built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lenis, and `next-themes`.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 with CSS variable design tokens
- **Motion:** Framer Motion (`framer-motion`) + Lenis smooth scroll (disabled on touch devices and when `prefers-reduced-motion` is enabled)
- **Theming:** `next-themes` (dark default with smooth light/dark toggle)
- **Typography & Media:** `next/font` (`Space Grotesk`, `Inter`, `JetBrains Mono`) and `next/image`
- **Icons & Analytics:** `lucide-react` and `@vercel/analytics`

## Project Structure

```text
src/
├── app/
│   ├── apple-icon.tsx        # Generated Apple Touch Icon
│   ├── globals.css           # Tailwind v4 setup, theme tokens, grain overlay
│   ├── icon.tsx              # Generated favicon
│   ├── layout.tsx            # Fonts, metadata, viewport, JSON-LD Person schema
│   ├── manifest.ts           # Web app manifest
│   ├── not-found.tsx         # Custom 404 page
│   ├── opengraph-image.tsx   # Dynamic Open Graph image (next/og)
│   ├── page.tsx              # Main single-page portfolio
│   ├── robots.ts             # robots.txt route
│   └── sitemap.ts            # sitemap.xml route
├── components/
│   ├── layout/               # Navbar, Footer, Providers (theme, Lenis, toast)
│   ├── sections/             # Hero, About, Projects, Honors, Experience, Stack, Contact
│   └── ui/                   # RevealText, Magnetic, Marquee, ProjectCover, SectionHeader
├── data/
│   └── portfolio.ts          # Single typed source of truth for all copy and links
└── lib/
    ├── assets.ts             # Server-side check for optional files in /public
    └── motion.ts             # Shared easing and fine-pointer hover hook
public/
├── certs/                    # Certificate images (.jpg)
└── projects/                 # Optional project screenshots (.png/.jpg)
```

## Getting Started

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run lint and production build:**

```bash
npm run lint
npm run build
npm start
```

## How to Edit Content

All portfolio copy, links, project descriptions, certificates, experience items, tech stack categories, and contact details live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update values there and re-run `npm run build` to verify TypeScript types and static generation.

## How to Add Portrait Photo, Resume, Certificates, and Screenshots

The site automatically detects files in `/public` at build/render time and falls back to clean editorial or gradient-mesh placeholders if any optional file is missing:

- **Hero Portrait Photo:** Place your clean portrait photo (transparent PNG or studio cutout works best) at `/public/farhan-portrait.png` (`.jpg` and `.webp` are also auto-detected).
- **Resume PDF:** Place your PDF at `/public/Farhan_Resume.pdf` to enable inline PDF preview and one-click download in the Resume modal.
- **Certificate Images:** Add `.jpg` files inside `/public/certs/`:
  - `/public/certs/martinovation.jpg`
  - `/public/certs/iit-ropar.jpg`
  - `/public/certs/1m1b.jpg`
  - `/public/certs/nptel-python.jpg`
  - `/public/certs/nptel-dbms.jpg`
- **Project Screenshots (optional):** Add 1200×750 images inside `/public/projects/`:
  - `/public/projects/p2shield.png`
  - `/public/projects/fasalrakshak.png`
  - `/public/projects/khaata.png`

## Deploying to Vercel

1. Push this repository to your GitHub account.
2. Sign in to [Vercel](https://vercel.com) and click **Add New… → Project**.
3. Import your GitHub repository (`Framework Preset` will be detected automatically as **Next.js**).
4. *(Optional)* Add an environment variable `NEXT_PUBLIC_SITE_URL` set to your production URL (e.g. `https://your-domain.vercel.app`) for canonical tags, `sitemap.xml`, and `robots.txt`.
5. Click **Deploy**.
6. *(Optional)* To attach a custom domain, open your project in Vercel → **Settings → Domains**, add your domain, and update the DNS records as shown by Vercel. Update `NEXT_PUBLIC_SITE_URL` to match and redeploy.
