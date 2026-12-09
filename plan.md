

## Workspace extension

`src/Workspace.jsx` provides the shared Messages and Contracts three-pane layout: a light list pane, a white center workspace, and a light details/activity pane. Messages includes local conversation filters, search, selection, and message composition. Contracts reuses the same shell with contract metrics, milestones, activity, terms, payments, and file panels. Both routes render through `AppFrame` and intentionally omit `CompactFooter`. The rail now routes brand and Home to `/opportunities`, avatar to `/profile`, Messages to `/messages`, and Contracts to `/contracts`; `/` defaults to Opportunities.

## Brand and home refinements

`src/BrandGuidelines.jsx` replaces the former Uma destination with a full brand system page at `/brand-guidelines`, covering the monogram, palette, typography, voice principles, and signature components. The rail utilities now include Notifications, Help, and a bottom Login control that opens a local-only sign-in dialog. The Opportunities homepage uses a wider `minmax(0, 1fr)` feed column with a 250px right rail and a wider container, reducing unused left-side space while preserving the two-column layout.

## Page spacing and contract workspace

Profile and Opportunities now share a `--page-top-spacing` value of 64px, keeping their first content rows aligned. Messages is intentionally reduced to a single centered placeholder card. Contracts uses a footer-free two-column split view: a selectable contract list on the left and a complete dynamically rendered contract detail panel on the right, with summary metrics, scope, milestones, client, terms, payments, activity, and local-only actions.

## Brand application and final workspace pass

The live APX.ph visual system is now applied globally: `#111211` ink, `#D6FF01` acid, `#F8F8F4` canvas, Arial display/body typography, DM Mono metadata, heavy tight headings, and hard-edged editorial surfaces replace the earlier soft rounded/coral treatment. Brand Guidelines is the source-of-truth board with all eight sections, exact tokens, copy controls, and a light/dark preview. Messages now mirrors Contracts as a footer-free two-column master-detail view with selectable conversations and local replies. The persistent rail uses evenly distributed navigation between the avatar and bottom utilities to match the supplied spacing reference, while the homepage keeps its two-column feed and right utility rail.

The extracted live tokens, typography, and CSS-built logo construction are recorded in `brand-tokens.md` so the design system can be audited without re-inspecting the live site.

## Vertical brand document

Brand Guidelines is now a scrolling five-chapter document rather than a single board. A sticky dark intro and contents index sits on the left, while the right column moves through Typography, Color Palette, Logo Guidelines, Imagery & Photography, and Brand Elements. Each chapter has a full-width editorial heading, a dedicated content area, and its own internal sub-sections; the sticky toolbar keeps the surface toggle and copy feedback available throughout the scroll. The former board modules were reorganized into these chapters, and a new imagery chapter adds photography principles, a hero image, treatment guidance, and a three-image crop strip.

## Homepage spacing alignment

The Opportunities layout now follows the same container rhythm as Profile: a 1180px maximum width, a 72px total side gutter at desktop widths, 40px below 940px, and 32px below 620px. This matches Profile's measured 36px left/right gutters at 1280px and its larger side margins on wide screens, instead of the previous 1320px homepage cap.
