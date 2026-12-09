

## Workspace extension

`src/Workspace.jsx` provides the shared Messages and Contracts three-pane layout: a light list pane, a white center workspace, and a light details/activity pane. Messages includes local conversation filters, search, selection, and message composition. Contracts reuses the same shell with contract metrics, milestones, activity, terms, payments, and file panels. Both routes render through `AppFrame` and intentionally omit `CompactFooter`. The rail now routes brand and Home to `/opportunities`, avatar to `/profile`, Messages to `/messages`, and Contracts to `/contracts`; `/` defaults to Opportunities.

## Brand and home refinements

`src/BrandGuidelines.jsx` replaces the former Uma destination with a full brand system page at `/brand-guidelines`, covering the monogram, palette, typography, voice principles, and signature components. The rail utilities now include Notifications, Help, and a bottom Login control that opens a local-only sign-in dialog. The Opportunities homepage uses a wider `minmax(0, 1fr)` feed column with a 250px right rail and a wider container, reducing unused left-side space while preserving the two-column layout.

## Page spacing and contract workspace

Profile and Opportunities now share a `--page-top-spacing` value of 64px, keeping their first content rows aligned. Messages is intentionally reduced to a single centered placeholder card. Contracts uses a footer-free two-column split view: a selectable contract list on the left and a complete dynamically rendered contract detail panel on the right, with summary metrics, scope, milestones, client, terms, payments, activity, and local-only actions.
