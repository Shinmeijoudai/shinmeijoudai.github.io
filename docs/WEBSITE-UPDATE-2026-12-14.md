# Momo Kids Lab — website update production dashboard

Status: review version committed; live deployment and visual QA pending.

| Item | Result / evidence |
|---|---|
| Website source audit | The domain is owned by this repository's CNAME. MomoKidsLab is the Math Island game source. |
| Recoverable baseline | [Backup commit](https://github.com/Shinmeijoudai/shinmeijoudai.github.io/commit/f327cd8aa89455d0259c13dd5dcda99f656a6733) |
| Yummy World More Details | Prepared in homepage update; not switched live yet. |
| Desktop information page | [Yummy World](https://momokidslab.com/yummy-world/) |
| Mobile information popup | Same page in a fullscreen dialog with close, browser back/forward, body lock and scroll restoration. |
| Educational content | Six worlds, 13 learning opportunities, cooking steps, food-change concepts, café plan and parent information. |
| Official artwork | 19 existing images copied byte-for-byte from MomoYummyWorld. No generated/stock art. |
| Game previews | Three lazy privacy-enhanced embeds with close, ended handling, mutual exclusion and music coordination. |
| Localization | 117 added strings complete in English, Spanish, Thai, Japanese and Simplified Chinese. |
| Behavioral QA | Eight grouped JSDOM checks passed; media callbacks mocked. |
| Desktop/mobile visual QA | Pending review in available Chrome. |
| Safari/native device QA | Not available in this environment; no Safari or physical-device pass claimed. |
| Review version | [Commit](https://github.com/Shinmeijoudai/shinmeijoudai.github.io/commit/fcbbfc2ec616af606f7e74b9e69b41a766bfd084) |
| Deployment | Existing GitHub Pages workflow; no DNS/hosting changes. Pending live verification. |

## Source verification

Source: [MomoYummyWorld](https://github.com/Shinmeijoudai/MomoYummyWorld), current main at the start of this update.

- js/data/worlds.js: 6 worlds, 10 recipe stages each, 5 story quests each = 60 recipes and **30 story quests**.
- assets/ingredients: **59** shipped ingredient pictures, not 167.
- assets/customers: art for 30 characters exists, but tools/file-list-build.mjs excludes customers until restaurant mode is added.
- js/storage.js: version 2 removed the old XP/cooking-level system. Do not promise 20 cooking levels.
- js/screens/settings.js: no screen-time control implemented; omitted from marketing.
- SPEC.md and i18n/en.json: offline, no account, ads, analytics, in-app purchases or chat.
- Café mode, 167 ingredient assets, 122 transformations and three café difficulties are clearly labeled planned.
- Expanded ingredient preparation/dragging is not represented as a completed feature.
- Existing bedtime page is already updated with six covers/videos; preserved unchanged.

## Review links

- [Desktop homepage review](https://momokidslab.com/preview/yummy-world-update/)
- [Responsive review](https://momokidslab.com/preview/yummy-world-update/responsive.html)

## Changed source

index.html; yummy-world/index.html; assets/yummy-copy.js; assets/yummy-world.css; assets/yummy-dialog.js; assets/game-previews.css; assets/game-previews.js; assets/languages.js; assets/site-music.js; assets/momo-tv.js; assets/yummy/**.

Behavior checks cover lazy iframe creation, all three video IDs, fullscreen permission, cover restoration, end callbacks, enabled and muted music preferences, TV/game mutual exclusion, registration/store-link preservation, mobile history/scroll state, five-language copy and asset identity.

Local visual Chromium tests could not run: installed wrapper points to a missing binary, and the browser download returned HTTP 403. Review pages support live browser verification.
