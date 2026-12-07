# Warung Senja — Kopi Terakhir Mbah Sari

A point-and-click adventure game in a little Indonesian coffee stall at dusk.
Mbah Sari has lost her last batch of *kopi Senja* — the rare beans that made her
warung famous — and the evening crowd is coming. Find the key, open the drawer,
and bring the beans home.

Entry for the make.fun bounty **best-point-and-click-game-20261206-2000**:
https://make.fun/bounty/best-point-and-click-game-20261206-2000
(referral code: `j9d1a2d9`)

## How to play

- **Click** anything that glows: the sugar jar, the wooden drawer, Mbah Sari
  herself, Si Oren the cat, the old kettle. The cursor turns into a pointer and
  a tooltip tells you what will happen.
- **Talk** to Mbah Sari — she remembers what you have done and her hints change
  as the story moves on.
- **Inventory** (the strip at the bottom) holds up to two objects. Click a slot
  (or press `1` / `2`) to pick an item up, then click something in the scene to
  use it on that thing. `Esc` puts the item away.
- **Keyboard**: `Tab` cycles the hotspots, `Enter` uses the focused one.
- Solve the story in order: the key hides behind the sugar jar, the key opens
  the drawer, the drawer hides the beans, and the beans belong to Mbah Sari.

## The game

- One painted scene: a wooden warung at dusk, string lights, a hanging lamp,
  rooftops against an ember sky — every pixel drawn with canvas code.
- One NPC with a memory: Mbah Sari's dialogue changes with each thing you find.
- One small story puzzle, plus a cat to pet and a kettle to boil.
- No network requests: every script is a file under `game/`, all art is drawn
  in code, all sounds are synthesized with the Web Audio API.

## Running it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome, for example with the kit's server:

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

Deterministic screenshots: `?shot=start|play|end&seed=1` stages a moment of the
story and sets `window.__shotReady` when the frame is painted. The screenshots in
`screenshots/` are taken that way: `1-play.jpg` is the cover (mid-puzzle, both
objects in the inventory), `2-start.jpg` the opening, `3-end.jpg` the ending.

## Handing it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

## License

MIT — see `LICENSE`.
