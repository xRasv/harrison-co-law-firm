# Harrison & Co. — Law Firm Template

A warm editorial law-firm marketing site built from a generated reference set. Next.js 15 (App Router) + Tailwind v4 + Motion + Newsreader/Inter, designed for a premium local practice.

## Stack
- Next.js 15 App Router (static)
- Tailwind CSS v4 with design tokens lifted from `DESIGN.md`
- Motion (Framer Motion successor) for scroll reveals and hover affordances
- `next/font` for Newsreader (serif) + Inter (sans)
- Lucide for line icons

## Sections
Hero · Trust strip · Services · About · Reputation · FAQ · Contact · Footer

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # production server
```

## Project structure
- `app/` — root layout, page, global styles
- `components/` — section components and shared building blocks
- `DESIGN.md` — design system source of truth
- `reference images/` — generated visual references
