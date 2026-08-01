# Recent gallery — Next.js 16

A faithful, responsive recreation of the visual system and core interactions at `recent.design/app-store-screenshots`, built with Next.js 16, React 19, TypeScript, Motion, and the App Router.

## Included

- Fixed editorial sidebar and responsive mobile drawer
- Nine browsable sections matching the reference navigation
- Data-driven category filters and recent/popular sorting
- Animated five-column gallery with responsive 4/3/2-column breakpoints
- Dynamic detail pages with horizontally scrollable screenshot rails
- Working subscription dialog and success state
- Original high-resolution gallery artwork generated for this implementation
- Reduced-motion support, semantic navigation, keyboard-friendly controls, and optimized images

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000/app-store-screenshots](http://localhost:3000/app-store-screenshots).

## Verify

```bash
npm run typecheck
npm run build
npm audit
```
