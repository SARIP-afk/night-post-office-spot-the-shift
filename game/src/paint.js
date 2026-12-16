// One door to every painter: the game asks for a chapter by id and never
// imports painters directly, so adding a chapter is one line here and one
// entry in scenes.js. Eighteen chapters: the first atlas (1-10) and the
// deep atlas (11-18), fifteen shifts each.

import { paintSortingRoom, paintGreenhouse } from './paint-rooms.js';
import { paintObservatoryGarden, paintAbyssLine } from './paint-journeys.js';
import { paintLanternMarket, paintMoonBakery } from './paint-market-bakery.js';
import { paintPaperHarbor, paintVelvetTheatre } from './paint-harbor-theatre.js';
import { paintBalloonDepot, paintStarlightLibrary } from './paint-depot-library.js';
import {
  paintStampGarden, paintClockworkPostTrain, paintKitePost, paintSnowGlobe,
} from './paint-deep-atlas-a.js';
import {
  paintFireflyYard, paintUmbrellaPost, paintBeehive, paintGrandHall,
} from './paint-deep-atlas-b.js';

const PAINTERS = {
  'sorting-room': paintSortingRoom,
  'observatory-garden': paintObservatoryGarden,
  'abyss-line': paintAbyssLine,
  'clockmaker-greenhouse': paintGreenhouse,
  'lantern-market': paintLanternMarket,
  'paper-harbor': paintPaperHarbor,
  'moon-bakery': paintMoonBakery,
  'velvet-theatre': paintVelvetTheatre,
  'balloon-depot': paintBalloonDepot,
  'starlight-library': paintStarlightLibrary,
  'stamp-garden': paintStampGarden,
  'clockwork-post-train': paintClockworkPostTrain,
  'kite-post': paintKitePost,
  'snow-globe-sorting': paintSnowGlobe,
  'firefly-sorting-yard': paintFireflyYard,
  'umbrella-post': paintUmbrellaPost,
  'beehive-post-office': paintBeehive,
  'grand-sorting-hall': paintGrandHall,
};

export function paintScene(ctx, sceneId, alt) {
  const painter = PAINTERS[sceneId];
  if (!painter) throw new Error(`unknown scene ${sceneId}`);
  ctx.save();
  ctx.clearRect(0, 0, 560, 420);
  painter(ctx, alt);
  ctx.restore();
}

export function painterIds() {
  return Object.keys(PAINTERS);
}
