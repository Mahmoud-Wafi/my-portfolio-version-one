# Mahmoud Wafi — portfolio, version one

A single-direction rebuild of the portfolio: editorial structure, a browser-framed
hero, and restrained motion. Next.js App Router, plain CSS, no animation library.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

Deploys on Vercel with the defaults: framework preset **Next.js**, build command
`npm run build`, output handled automatically.

## Pages

- `/` home
- `/work` full project index
- `/work/[slug]` case study for every project
- `/services` capabilities in detail
- `/process` how an engagement runs
- `/contact` contact details

## Motion

CSS transitions and one IntersectionObserver per reveal group. Everything animates
`transform` and `opacity` only. All motion is disabled under
`prefers-reduced-motion: reduce`.

## Content

All project facts, metrics and links come from the existing portfolio data.
No testimonials, client counts or numbers were invented.
