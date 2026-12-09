# APX.ph Community Platform — Outcome Checklist

## Profile page

- [x] Build a minimalist top navigation bar with a placeholder brand logo on the left, utility icons, a dark pill-shaped `Login` button, and a hamburger menu icon on the right.
- [x] Build a responsive three-column member overview with a rounded portrait card and floating white `Member / Karen` badge, a `Karen's Information` card with a 2x2 grid of verified-detail tiles, and an `About Karen` card with a location pill and two short placeholder paragraphs.
- [x] Place a `Services` section immediately below the member overview, replacing the reference listing title, with a horizontal row of rounded service cards using category tags, rating/pricing badges, and placeholder imagery.
- [x] Make the services rail horizontally scrollable with navigation controls and add an interactive accordion toggle inside every service card that reveals placeholder details, deliverables, and a CTA button.
- [x] Place `Karen's Reviews` as the last content section before the footer, including a total-review subtitle, `01 / 05` carousel counter, left/right controls, horizontal white review cards, reviewer avatar/name/date, five-star rating, numeric score, quote, and a vertical `Show all` pill.
- [x] Build a compact `#18191B` footer with no oversized watermark, retaining one row for the logo, essential links, social icons, and minimal copyright text.

## Opportunities page

- [x] Build the Opportunities page in React + Vite as a frontend-only UI/design prototype with no database, backend, authentication, or API setup, using local React state and hardcoded mock JSON arrays for posts, users, comments, and interactions.
- [x] Reuse the shared minimalist top navigation bar with seamless switching between the Profile page and Opportunities feed, plus the compact dark footer.
- [x] Build a Facebook-inspired centered feed with optional lightweight filter and saved-opportunity sidebars, rounded white post cards, author avatar/name/role/timestamp, title, category and skill tags, budget/rate, description, attachment preview, engagement stats, and action footer.
- [x] Implement local-state Like/Heart controls that toggle active state and increment/decrement the like counter, a Bookmark/Save control that toggles saved state, and an inline Comment thread with placeholder comments, working text input, and immediate local posting.
- [x] Implement category filters and a Saved opportunities filter with an empty state and saved-item shortcuts.
- [x] Implement an Upwork-style opportunity detail drawer opened from a post title, attachment, or saved item, including full description, scope, requirements/skills tags, budget/timeline/client metadata, interactive Like/Bookmark/Comment controls, and a mock `Apply / Submit proposal` form.

## Shared technical constraints

- [x] Keep all pages responsive across desktop and mobile while preserving the soft neutral `#F8F9FA` background, rounded white cards, muted editorial palette, and modern typography.
- [x] Keep all text, metrics, images, users, posts, and interactions as placeholder content suitable for prototype review.
