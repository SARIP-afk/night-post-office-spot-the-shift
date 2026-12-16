# night-post-office-spot-the-shift

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/SARIP-afk/night-post-office-spot-the-shift/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/SARIP-afk/night-post-office-spot-the-shift/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Night Post Office — Spot the Shift.** A spot-the-difference atlas in ten
hand-painted canvas chapters: the Sorting Room, the Observatory Garden, the
undersea Abyss Line, the Clockmaker's Greenhouse, the Lantern Market, the Paper
Harbor, the Moon Bakery, the Velvet Theatre, the Balloon Depot and the
Starlight Library. One hundred and four shifts hide in the right-hand pictures —
a cat's lost collar bell, an owl's swapped scarf, a paper crane on a lantern, a
lighthouse lit too early, a stage moon gone full.

Click a difference on either picture to mark it on both, with a numbered gold
ring, a particle burst and a chime that climbs with your streak. Three modes
share the atlas: **Cozy** (double time, six free hints, gentle misses),
**Classic** (misses cost 5 seconds) and **Blitz** (half time, double score).
Hints circle one hiding shift, a magnifier lens and a keyboard reticle help
with the sneaky ones, pause veils the pictures, time-up offers a reveal of the
shifts that got away, and every chapter earns up to three stars toward your
atlas progress and final rank, from Apprentice Sorter to Postmaster of the
Night. All art is drawn in code and all sound is synthesized — no assets, no
network.

Entered in the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## Run it

```sh
node serve.ts
# then open http://localhost:8080/
```

The game is static files under `game/` with no build step and no network
requests; `game/index.html` also opens directly in a desktop browser.
`main.ts` hands the entry in: it copies `game/` and `screenshots/` to the
output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
