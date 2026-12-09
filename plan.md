
## Extension — Opportunities page

The Opportunities view reuses the shared APX.ph topbar, page switcher, compact footer, typography, neutral canvas, and rounded card system. The route is `/opportunities`; `src/main.jsx` keeps a lightweight `popstate` router with no client-side routing dependency. `src/Opportunities.jsx` owns mock opportunity posts and local state for likes, saved state, inline comments, category filters, selected detail post, and the mock proposal form. The main feed is paired with browse/saved sidebars on desktop and a compact horizontal filter rail on mobile. Opening any title, attachment, or saved item reveals a fixed detail drawer with full listing content and local-only proposal controls.
