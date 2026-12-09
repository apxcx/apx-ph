# Project APX.ph — Community Profile Website

## Design direction

**Design movement:** Quiet editorial product design with the warmth of a premium community directory.

**Core principles:**
- Give the member profile the visual weight of a printed dossier: generous margins, calm contrast, and tactile cards.
- Keep data legible through small labels, soft gray verification tiles, and concise hierarchy.
- Use motion as a signpost rather than decoration: rails slide, service detail panels unfold, and controls provide clear feedback.
- Treat imagery as placeholder texture, not as fabricated proof; the page is ready for real member content later.

**Color philosophy:** The `#F8F9FA` canvas creates a quiet field around white cards. Near-black `#18191B` is reserved for primary actions and the compact footer. Muted lilac, pale blush, sage, and butter-yellow act as soft category signals without overpowering the member story.

**Layout paradigm:** A responsive editorial dossier: a three-card member spread flows into horizontal service and review rails, using the same generous outer rhythm and rounded containers throughout.

**Signature elements:**
1. A compact APX wordmark with a circular dot mark.
2. White floating identity badges layered over image cards.
3. Rail controls that feel like small pieces of the card system rather than generic UI chrome.

**Interaction philosophy:** Every interactive control makes the next state obvious. Services can be opened independently to reveal details and a CTA; rails move by one card group; the review counter reflects the active review position; the mobile menu opens as a small in-flow panel.

**Animation:** 220–380ms ease-out transitions, small hover lifts, and height/fade transitions for accordion panels. Respect `prefers-reduced-motion` by disabling transforms and automatic movement.

**Typography system:** Use Plus Jakarta Sans for crisp editorial display and DM Sans for compact utility text. Headings use a tight line-height and near-black weight; body copy stays at 14–16px with relaxed line-height.

**Brand essence:** APX.ph is a calm, human-first directory for discovering people and services worth returning to. Personality: considered, welcoming, quietly confident.

**Brand voice:** Direct, warm, and specific. Example lines: “Find the right person for the next chapter.” / “A closer look at how Karen helps.”

**Wordmark & logo:** A small outlined orb with an offset coral center, followed by the APX.ph wordmark in a compact semibold lockup.

**Signature brand color:** Soft coral `#F29D8F`, used sparingly for the logo center and a small number of active states.

## Implementation

React + Vite static frontend. No database, backend, authentication, or external APIs. Mock arrays live in `src/App.jsx`; local state powers the mobile menu, service accordion, services rail, and review rail. `src/styles.css` contains all design tokens and responsive behavior. `public/manus-routes.json` documents the single `/` route.

## Project structure

- `index.html` — Vite document shell and font preload.
- `src/main.jsx` — React entry point.
- `src/App.jsx` — page sections, mock content, icons, and local interactions.
- `src/styles.css` — tokens, layout, card styling, responsive breakpoints, and motion.
- `public/manus-routes.json` — route manifest for the managed preview.
- `app.config.ts` — project logo metadata.
