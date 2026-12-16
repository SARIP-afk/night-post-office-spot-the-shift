// One door to every painter: the game asks for a chapter by id and never
// imports painters directly, so adding a chapter is one line here and one
// entry in scenes.js.

import { paintSortingRoom, paintGreenhouse } from './paint-rooms.js';
import { paintObservatoryGarden, paintAbyssLine } from './paint-journeys.js';
import { paintLanternMarket, paintMoonBakery } from './paint-market-bakery.js';
import { paintPaperHarbor, paintVelvetTheatre } from './paint-harbor-theatre.js';
import { paintBalloonDepot, paintStarlightLibrary } from './paint-depot-library.js';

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
