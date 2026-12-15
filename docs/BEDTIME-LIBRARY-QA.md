# Bedtime library production dashboard

Published December 14, 2026 (Los Angeles). [Live library](https://momokidslab.com/bedtime-story/) · [Yummy World report](WEBSITE-UPDATE-2026-12-14.md)

| Section | Task | Result |
|---|---|---|
| A01 | Existing website audit | Complete; latest concurrent episode publications and Music/Suno navigation retained. |
| A02 | Page structure | Live at the existing /bedtime-story/ address; single Bedtime Stories navigation item. |
| A03 | Chapter filters | Six controls; URL query state and browser back/forward verified. |
| A04 | Episode catalog | 22 unique episodes across five chapters. |
| A05 | Cards | Ten published stories; twelve Coming Soon, at this verification checkpoint. |
| A06 | Embedded playback | Click-to-load, exclusive player, fullscreen, close, cover restoration and error fallback. |
| A07 | Background music | Bedtime page remains silent; prior preference retained for other pages. |
| A08 | Coming Soon | No playable control or invented video ID on unreleased cards. |
| A09 | Artwork | Existing official covers and approved EP08–11 derivatives reused. Later covers use CSS placeholders. |
| A10 | Responsive layout | Three/two/one columns; Chrome viewport checks 320,375,390,430,768,1024,1440 and desktop. |
| A11 | Languages | English, Spanish, Thai, Japanese and Simplified Chinese; filters retained across language reload. |
| A12 | Central data | catalog.json with build-page.py; static crawlable HTML. |
| A13 | SEO | Canonical, Open Graph, one H1 and ItemList. Unknown durations/dates omitted. |
| A14 | Accessibility/privacy | Keyboard controls, focus styles, reduced motion, lazy embeds, parent YouTube disclosure. |
| A15 | Regression checks | Five grouped automated behavioral checks passed; separate live Chrome interactions completed. |
| A16 | Deployment | Existing GitHub Pages; combined publication and cover fix deployed. Cache version refreshed. |
| A17 | Delivery | Catalog, reproducible tests, inventory and this dashboard committed alongside the site. |

## Evidence and limits

[Behavioral results](../tests/library-results.json) · [Test instructions](../tests/README.md) · [Publication inventory](BEDTIME-PUBLICATION-INVENTORY.csv)

Automated checks use JSDOM and mocked media callbacks. Live Chrome checks covered layout, all five languages, filter history, embedded YouTube creation, exclusive playback, close and cover restoration. The browser reported extension metadata errors, not an application exception in these checks. Full videos were not watched end-to-end. Safari and physical Android/iPhone devices were unavailable; no native-device pass is claimed.

Screenshots: [Desktop library](screenshots/bedtime-desktop.jpg) · [Phone layout](screenshots/bedtime-mobile.jpg).

No new generated images/audio. Image credits: 0; ElevenLabs credits: 0. No new paid service or DNS change.

Rollback: normal revert of the relevant release commits, retaining later unrelated episode publications and music changes. Original checkpoint: ca3f92a56a1f11e318fa5857314ea32d21c56187. Combined publication: e5d3e43746dcd31fab3d00ab1c2701ff3a5364fa. Cover lifecycle fix: f6f6b180bc7dbc4e7042d0262ad6ff4efea8ea16; cache refresh: 744f1dd13ad10dadf3b7175d8744efadfcc8c296.
