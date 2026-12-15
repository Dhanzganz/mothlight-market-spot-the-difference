# Mothlight Market — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Dhanzganz/mothlight-market-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Dhanzganz/mothlight-market-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Six hand-painted twin pictures — a lantern market, a harbor at dawn, a glass
garden, a pine camp, a bakery street and a starfall observatory — with 51
differences hiding between them. Click a difference in either picture to mark
both twins; quick finds build a streak multiplier, wrong clicks cost five
seconds, hints make the moth circle a hiding spot, and the magnifier lens
zooms in close. Clear a scene to earn up to three stars and unlock the next.

## Play

Open `game/index.html` in a desktop browser, or serve it locally:

```sh
node serve.ts   # http://localhost:8080
```

Keyboard: arrows move the reticle, Enter marks, H hint, M lens, P pause,
1–6 jump to an unlocked scene. A relaxed mode removes the timer.

## Layout

- `game/` — the static game (canvas painters in `game/src/scenes-*.js`,
  rules in `game/src/engine.js`, campaign data in `game/src/levels.js`)
- `main.ts` — hands `game/` and `screenshots/` in with a dossier
- `screenshots/` — real renders of the game, cover first

MIT licensed. All art, names and sounds are original and drawn or synthesized
in code; the game loads nothing from the network.
