

## Persistent application rail

Both Profile and Opportunities render inside `AppFrame`, which provides a fixed 92px desktop / 78px mobile left rail and a rounded main content frame. `AppRail` owns the crisp line-art SVG navigation, active item state, avatar, notification dot, and bottom Help utility. Home and Opportunities both route to `/opportunities`, while the active highlight is chosen by the current page view.
