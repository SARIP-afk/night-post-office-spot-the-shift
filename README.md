# night-post-office-spot-the-shift

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/SARIP-afk/night-post-office-spot-the-shift/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/SARIP-afk/night-post-office-spot-the-shift/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Night Post Office — Spot the Shift, deep-atlas edition.** A
spot-the-difference atlas in **eighteen hand-painted canvas chapters** with
**224 named differences of eleven types** — colour, count, appeared,
vanished, emblem, label, time, pattern, glow, swapped and shape. The first
atlas runs from the Sorting Room to the Starlight Library; the deep atlas
(chapters 11–18, fifteen shifts each) adds the Stamp Garden, the Clockwork
Post Train, the Kite Post, the Snow Globe Sorting, the Firefly Sorting Yard,
the Umbrella Post, the Beehive Post Office and the Grand Sorting Hall.

Every difference has a name and a type, and the **shift ledger** under the
pictures ticks each one off as you find it — unfound shifts show only their
type, so the ledger is a fair checklist. Click a difference on either picture
to mark it on both, with a numbered gold ring, a particle burst and a chime
that climbs with your streak.

**Five modes** share the atlas: **Cozy** (double time, six free hints, gentle
misses), **Classic** (misses cost 5 seconds), **Blitz** (half time, double
score), **Marathon** (all eighteen chapters back to back on one running
score) and **Daily** (today's seeded chapter, same for every player that
day, with a kept best score). Hints are tiered — a wide ring, then a tighter
ring that names the type, then the shift's name. A magnifier lens and a
keyboard reticle help with the sneaky ones, pause veils the pictures, time-up
offers a reveal of the shifts that got away, and every chapter earns up to
three stars with per-chapter progress chips toward your atlas total and final
rank, from Apprentice Sorter to Postmaster of the Night. All art is drawn in
code and all sound is synthesized — no assets, no network.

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
