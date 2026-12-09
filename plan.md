

## Workspace extension

`src/Workspace.jsx` provides the shared Messages and Contracts three-pane layout: a light list pane, a white center workspace, and a light details/activity pane. Messages includes local conversation filters, search, selection, and message composition. Contracts reuses the same shell with contract metrics, milestones, activity, terms, payments, and file panels. Both routes render through `AppFrame` and intentionally omit `CompactFooter`. The rail now routes brand and Home to `/opportunities`, avatar to `/profile`, Messages to `/messages`, and Contracts to `/contracts`; `/` defaults to Opportunities.
