# Granite & Grit — Curling

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/myongxiang59-netizen/granite-grit-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/myongxiang59-netizen/granite-grit-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A complete top-down curling game for make.fun's "Make the best curling game"
bounty ($100, 50 paid places, free entry, closes 2027-01-04 21:25 UTC).

- Sheet from above with the house, both teams' stones (blue = you, red = AI),
  a brush/sweep trail, and the end, hammer and score on screen.
- Drag back from the stone to aim and set power, release to throw; move the
  mouse fast over the ice to sweep and reduce friction.
- Stone collisions and curl, 4 ends vs AI, scoring by the stones closest to
  the button, restart button.
- Offline static files, no network: open `game/index.html` in desktop Chrome,
  or run `node serve.ts` and open http://localhost:8080.
- `main.ts` (Node 22) hands the entry in: it copies `game/` and
  `screenshots/` to `/output` and writes `dossier.json` with
  `buildDossier` from `vendor/makefun-game.ts` (the kit's copy, unchanged).
  Locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

Screenshots in `screenshots/` are real renders of the game's own code.
Licensed under the MIT License (see `LICENSE`).
