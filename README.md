# Emberwake
An original, offline tactical card duel on a river of lanterns. MIT licensed.

Open game/index.html in desktop Chrome. Click Launch or press Enter; click a card or press 1–5. Both fleets are visible. The rival plays left to right. Each crossing awards two lights to the higher strength (one each on ties). Sun receives +3 on crossings 1 and 4, Tide on 2 and 5, Star on 3. Most lights after five crossings wins; a tied total favors the rival. Enter restarts.

Reproducible screens: ?demo=title, table, win, loss. These presets do not alter normal duel rules.

Build with Node 22.18+: `node main.ts`. Outputs /output/game, /output/screenshots and /output/dossier.json. Set MAKEFUN_OUTPUT_DIR to override. No dependencies or network used by game or build. vendor/makefun-game.ts is the unchanged kit library. Screenshots are unedited Chrome renders at 1280×800.

Prepared for best-card-game-20261218-0000. No make.fun registration, wallet creation, signing or submission was performed. Owner must supply the required session transcript and complete submission before 2026-12-19 00:00 UTC.
