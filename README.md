# Acme Landing Page

A fully responsive landing page built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

## Live Sections

- Navbar — fixed, responsive, mobile hamburger menu
- Hero — headline, CTAs, dashboard stat mockup
- Features — 6-feature grid
- Testimonials — fetched from a mock API route with skeleton loading
- Pricing — 3-tier cards with highlighted plan
- CTA — email capture form with success state
- Footer — 4-column links + copyright

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm 9+

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/acme-landing.git
cd acme-landing

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

> **Windows PowerShell note:** If you get a script execution error, run this once in an admin terminal:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`
> Or use `cmd.exe` instead of PowerShell.

---

## Approach Taken

### Architecture

- **Next.js App Router** — used `app/` directory with server and client components separated by concern. Static sections (Hero, Features, Pricing, Footer) are server components by default. Interactive sections (Navbar, Testimonials, CTA) are marked `"use client"`.
- **Mock API** — `app/api/testimonials/route.ts` acts as a real API endpoint returning JSON, keeping the data layer decoupled from the UI. This mirrors how a real backend integration would work.
- **Custom hook** — `hooks/useTestimonials.ts` encapsulates the fetch logic and loading state, keeping the Testimonials component clean and the data logic reusable.
- **Reusable Card component** — `components/Card.tsx` is a single wrapper used across Features, Testimonials, and Pricing, ensuring visual consistency from one source of truth.

### Styling

- Tailwind CSS utility classes throughout — no custom CSS files beyond the global `globals.css` for Tailwind directives and `scroll-behavior: smooth`.
- Extended the Tailwind config with a `brand` color palette so all brand colors reference a single token (`brand-600`, `brand-700`, etc.) rather than hardcoded hex values.

### Responsiveness

- Mobile-first grid layouts (`grid sm:grid-cols-2 lg:grid-cols-3`)
- Navbar collapses to a hamburger menu on small screens
- Hero CTAs stack vertically on mobile, row on desktop
- Pricing and feature cards reflow from 1 → 2 → 3 columns

---

## AI Usage Explanation

Amazon Q Developer (AWS's AI coding assistant) was used to scaffold and generate this project. Here's how it was used and where human judgment was applied:

- **Scaffolding** — AI generated the initial file structure, component shells, and Tailwind config.
- **Component generation** — Each component was generated with a clear prompt describing its purpose, props, and visual intent.
- **Mock API** — AI wrote the route handler and the custom hook wiring them together.
- **Review** — The generated output was reviewed for correctness: component boundaries (`"use client"` placement), TypeScript types, accessibility attributes (`aria-label` on the hamburger button), and semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`).
- **Security** — AI flagged and upgraded a vulnerable Next.js version during setup.

AI accelerated the boilerplate-heavy parts (config files, repetitive component structure). Decisions around component boundaries, reusability strategy, and the overall information architecture were directed by the developer.

---

## Improvements With More Time

### Features
- **Dark mode** — add Tailwind's `dark:` variant with a toggle stored in `localStorage`
- **Animations** — use `framer-motion` for scroll-triggered fade-ins on section entry
- **Blog / changelog section** — fetch from a CMS (Contentlayer or Sanity) to make content editable without code changes
- **i18n** — add `next-intl` for multi-language support

### Code Quality
- **Error boundary** — wrap the Testimonials section in an error boundary so a failed API call degrades gracefully instead of crashing the page
- **Environment variables** — move the API base URL to `.env.local` so it's configurable per environment
- **Storybook** — add isolated component stories for Card, Navbar, and Pricing to document and test components visually
- **Unit tests** — add Jest + React Testing Library tests for the `useTestimonials` hook and the CTA form submission logic

### Performance
- **Image optimization** — replace emoji icons with optimized SVGs and use `next/image` for any photos
- **Font subsetting** — limit Inter to only the weights actually used (`400`, `600`, `800`) to reduce font payload
- **Bundle analysis** — run `@next/bundle-analyzer` to identify and code-split any heavy dependencies

### Infrastructure
- **CI/CD** — add a GitHub Actions workflow to run `next build` and type-check on every PR
- **Deploy to Vercel** — one-click deploy with preview URLs per branch

---

## Project Structure

```
├── app/
│   ├── api/testimonials/route.ts   # Mock API endpoint
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Card.tsx                    # Reusable card wrapper
│   ├── CTA.tsx                     # Email capture form
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Pricing.tsx
│   └── Testimonials.tsx            # Fetches from mock API
├── hooks/
│   └── useTestimonials.ts          # Data fetching hook
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
