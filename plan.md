# Project APX.ph — Community Profile Website

## Design direction

APX.ph uses quiet editorial product design with the warmth of a premium community directory. The page keeps the supplied reference’s soft neutral canvas, generous rounded white cards, near-black type, muted lilac/rose/sage accents, and compact dark footer.

The layout is a responsive editorial dossier: a three-card member spread flows into horizontal service and review rails. Motion is restrained and purposeful: service cards open in place, rails move by one card group, buttons lift slightly on hover, and reduced-motion preferences are respected.

Typography uses Plus Jakarta Sans for display headings and DM Sans for compact utility copy. The signature brand color is soft coral `#F29D8F`, used for the APX mark and small active states. The brand voice is direct, warm, and specific, with placeholder copy clearly treated as prototype material.

## Implementation

React + Vite static frontend. No database, backend, authentication, or external APIs. Mock arrays live in `src/App.jsx`; local state powers the mobile menu, service accordion, and review rail. `src/shared.jsx` contains shared icon, brand, and compact-footer primitives. `src/styles.css` contains all design tokens and responsive behavior. `public/manus-routes.json` documents the single `/` route.

## Project structure

- `index.html` — Vite document shell and font preload.
- `src/main.jsx` — React entry point.
- `src/App.jsx` — profile page sections, mock content, and local interactions.
- `src/shared.jsx` — shared icons, brand mark, and compact footer.
- `src/styles.css` — tokens, layout, card styling, responsive breakpoints, and motion.
- `public/manus-routes.json` — route manifest for the managed preview.
- `app.config.ts` — project logo metadata.
