# Murli Prajapati — Portfolio

Personal portfolio of Murli Prajapati, web developer & UI/UX designer in Delhi and co-founder of Bielco.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- GSAP (ScrollTrigger) and Motion for animation, Lenis for smooth scroll
- Text effects adapted from [React Bits](https://reactbits.dev) (MIT + Commons Clause, © David Haz)
- Prerendered to static HTML at build time for SEO

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # type-check, client build, SSR build, prerender into dist/
npm run preview   # serve dist/ locally
```

The output in `dist/` is fully static — deploy it to any static host (Cloudflare Pages: build command `npm run build`, output directory `dist`).
