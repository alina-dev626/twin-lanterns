[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alina-dev626/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alina-dev626/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# 🏮 Twin Lanterns

A spot-the-difference game across six hand-painted scenes, each with a twin
that is *almost* identical. Hunt every difference before the lanterns burn out.

**Play:** https://alina-dev626.github.io/twin-lanterns/game/

## The scenes

| # | Scene | Differences | Clock |
|---|-------|-------------|-------|
| 1 | ⚓ Harbor Dawn | 7 | 2:30 |
| 2 | 🏮 Night Market | 9 | 2:50 |
| 3 | 🫖 Garden Tea | 9 | 2:50 |
| 4 | ⛩️ Mountain Shrine | 10 | 3:10 |
| 5 | ⛄ Snow Village | 11 | 3:20 |
| 6 | 🔭 Star Observatory | 12 | 3:40 |

58 differences in all — vanished sailboats, swapped scarves, a cat claiming
the dessert stall, a ringed planet that lost its ring. Every scene is drawn
in code (canvas vector painting, no image assets), and the twin panel differs
from the original *only* where a declared difference says it does.

## How to play

- **Click / tap either picture** to mark a difference. Found spots get a gold
  ring and check on both panels, a burst of sparks, and a note naming what changed.
- **Chain quick finds** (within 8 seconds) to raise your combo multiplier, up to ×5.
- **Wrong guesses cost 5 seconds** and 25 points, and break your combo.
  Re-clicking an already-found spot is free.
- **3 hints per scene** (−150 pts): a lantern beacon pulses over one hiding difference.
- **🔍 Magnifier** lens for close inspection; **keyboard hunt** with arrows/WASD
  crosshair, Tab to switch panels, Enter to mark. H hint · Z zoom · P pause · R restart.
- Clear a scene for a time bonus (+10/sec left) and 1–3 stars; progress,
  stars and best scores are saved in your browser.

## Run locally

No build step, no dependencies, works offline:

```sh
cd game && python3 -m http.server 8000
# open http://localhost:8000
```

Source layout: `game/src/scenes.js` (the six painters), `paint.js` (shared
vector primitives), `levels.js` (difference data), `main.js` (game flow),
`audio.js` (WebAudio synth), `style.css`.
