// The ten chapters of the Night Post Office atlas and every shift hidden in the
// right-hand picture of each. Coordinates live in the 560x420 picture space both
// canvases share; r is the forgiving click radius, sized to the object so a fair
// click always lands. Difficulty rises chapter by chapter: early shifts change a
// whole object's colour, late ones hide in a count, a label or a small emblem.

export const PICTURE_W = 560;
export const PICTURE_H = 420;

export const SCENES = [
  {
    id: 'sorting-room', chapter: 'Chapter 1', short: 'Sorting',
    name: 'The Sorting Room', difficulty: 'Gentle', seconds: 150,
    intro: 'The night clerk swears nothing moved. The cat, Mabel, says otherwise. Nine shifts hide among the parcels.',
    diffs: [
      { x: 468, y: 80, r: 38, label: 'the wall clock tells a different time' },
      { x: 92, y: 84, r: 36, label: 'the moon outside the window is full, not crescent' },
      { x: 402, y: 284, r: 32, label: "Mabel the cat has lost her collar bell" },
      { x: 356, y: 196, r: 36, label: 'the big parcel wears a green ribbon, not red' },
      { x: 250, y: 104, r: 34, label: 'the poster stamp shows a heart, not a star' },
      { x: 280, y: 40, r: 34, label: 'the middle lamp shade turned plum' },
      { x: 508, y: 292, r: 36, label: 'the counter plant blooms blue, not pink' },
      { x: 92, y: 252, r: 36, label: 'one mail slot is labelled B, not A' },
      { x: 176, y: 296, r: 36, label: 'an extra letter waits on the scale' },
    ],
  },
  {
    id: 'observatory-garden', chapter: 'Chapter 2', short: 'Observatory',
    name: 'The Observatory Garden', difficulty: 'Tricky', seconds: 145,
    intro: 'Up on the roof, the astronomer gardens by starlight. Nine shifts drifted in with the dusk.',
    diffs: [
      { x: 92, y: 88, r: 40, label: 'the balloon stripe turned teal' },
      { x: 452, y: 216, r: 34, label: 'the owl swapped its scarf for a bow' },
      { x: 148, y: 296, r: 38, label: 'the star chart gained a star' },
      { x: 332, y: 244, r: 36, label: 'the telescope band turned gold' },
      { x: 92, y: 348, r: 38, label: 'the planter blooms turned violet' },
      { x: 282, y: 78, r: 34, label: 'one string-light bulb went dark' },
      { x: 432, y: 334, r: 36, label: 'the book on the bench vanished' },
      { x: 482, y: 128, r: 34, label: 'the dome window lit up' },
      { x: 212, y: 366, r: 36, label: 'a flower sprouted from the watering can' },
    ],
  },
  {
    id: 'abyss-line', chapter: 'Chapter 3', short: 'Abyss',
    name: 'The Abyss Line', difficulty: 'Sneaky', seconds: 140,
    intro: 'The undersea train runs on time, mostly. Ten shifts are riding without tickets.',
    diffs: [
      { x: 108, y: 116, r: 40, label: 'the fish outside turned coral-red' },
      { x: 470, y: 124, r: 40, label: 'the octopus is holding a ticket' },
      { x: 280, y: 92, r: 36, label: 'the route map marks a different stop' },
      { x: 98, y: 332, r: 36, label: 'the suitcase sticker became a shell' },
      { x: 362, y: 156, r: 34, label: 'one hanging strap turned orange' },
      { x: 494, y: 172, r: 36, label: 'the coral outside the window turned purple' },
      { x: 148, y: 72, r: 34, label: 'extra bubbles rise past the window' },
      { x: 280, y: 40, r: 36, label: 'the line sign points the other way' },
      { x: 182, y: 300, r: 38, label: 'the seat cushion lost its stripes' },
      { x: 468, y: 306, r: 34, label: "the conductor robot's bow tie turned green" },
    ],
  },
  {
    id: 'clockmaker-greenhouse', chapter: 'Chapter 4', short: 'Greenhouse',
    name: "The Clockmaker's Greenhouse", difficulty: 'Devilish', seconds: 135,
    intro: 'Every clock here keeps a different hour, on purpose. Ten shifts keep time with them.',
    diffs: [
      { x: 116, y: 146, r: 44, label: 'the great gear turned copper' },
      { x: 432, y: 132, r: 36, label: 'the greenhouse bird turned scarlet' },
      { x: 280, y: 96, r: 40, label: 'the tower clock reads VII, not VI' },
      { x: 182, y: 292, r: 36, label: 'the teapot steam curls into a heart' },
      { x: 472, y: 344, r: 36, label: 'the big flowerpot gained polka dots' },
      { x: 362, y: 216, r: 36, label: 'the pendulum bob became a star' },
      { x: 252, y: 186, r: 34, label: 'a butterfly arrived over the ferns' },
      { x: 68, y: 56, r: 40, label: 'the painted sun lost two rays' },
      { x: 72, y: 282, r: 40, label: 'the monstera leaf turned variegated' },
      { x: 498, y: 216, r: 34, label: 'the small shelf clock shows midnight' },
    ],
  },
  {
    id: 'lantern-market', chapter: 'Chapter 5', short: 'Market',
    name: 'The Lantern Market', difficulty: 'Bustling', seconds: 150,
    intro: 'The midnight market sells stamps, sweets and second-hand moons. Eleven shifts slipped into the stalls.',
    diffs: [
      { x: 84, y: 78, r: 38, label: 'the big round lantern turned teal' },
      { x: 280, y: 54, r: 36, label: 'the market sign shows a heart, not a star' },
      { x: 468, y: 82, r: 38, label: 'a paper crane landed on the tall lantern' },
      { x: 96, y: 122, r: 38, label: 'the sweet stall awning turned violet' },
      { x: 214, y: 218, r: 34, label: 'the sweet jar candies turned blue' },
      { x: 338, y: 170, r: 34, label: 'the crate cat gained a green bow' },
      { x: 472, y: 186, r: 36, label: 'the gift parcel ribbon turned gold' },
      { x: 112, y: 292, r: 36, label: 'an extra apple joined the fruit pile' },
      { x: 240, y: 304, r: 36, label: 'the bread basket holds one more loaf' },
      { x: 368, y: 296, r: 36, label: 'the stall plant blooms turned orange' },
      { x: 488, y: 310, r: 34, label: 'the little stall clock shows midnight' },
    ],
  },
  {
    id: 'paper-harbor', chapter: 'Chapter 6', short: 'Harbor',
    name: 'The Paper Harbor', difficulty: 'Breezy', seconds: 145,
    intro: 'Paper boats carry the dawn post across the bay. Eleven shifts are hiding in the rigging.',
    diffs: [
      { x: 88, y: 72, r: 40, label: 'the morning sun lost two rays' },
      { x: 214, y: 64, r: 36, label: 'one more bird joined the dawn flock' },
      { x: 340, y: 86, r: 36, label: 'the harbour balloon stripe turned plum' },
      { x: 478, y: 112, r: 38, label: 'the lighthouse lamp lit up early' },
      { x: 106, y: 196, r: 40, label: 'the sail emblem became a heart' },
      { x: 234, y: 210, r: 36, label: 'the leaping fish turned coral-red' },
      { x: 358, y: 200, r: 34, label: 'the buoy stripes turned green' },
      { x: 486, y: 242, r: 34, label: 'the lighthouse door turned red' },
      { x: 122, y: 320, r: 36, label: 'the dock parcel ribbon turned violet' },
      { x: 264, y: 322, r: 36, label: "the fisher cat's hat turned yellow" },
      { x: 424, y: 328, r: 36, label: 'the dock lantern glow turned blue' },
    ],
  },
  {
    id: 'moon-bakery', chapter: 'Chapter 7', short: 'Bakery',
    name: 'The Moon Bakery', difficulty: 'Warm', seconds: 145,
    intro: 'Croissants rise while the town sleeps. Eleven shifts are proofing among the loaves.',
    diffs: [
      { x: 86, y: 78, r: 38, label: 'the window moon is full, not crescent' },
      { x: 206, y: 68, r: 36, label: 'the menu board cake gained a cherry' },
      { x: 332, y: 74, r: 36, label: 'the bakery clock tells a different time' },
      { x: 468, y: 86, r: 36, label: 'the top shelf jar turned violet' },
      { x: 98, y: 152, r: 40, label: 'the tall cake gained a cherry on top' },
      { x: 224, y: 194, r: 36, label: 'one more croissant fills the basket' },
      { x: 350, y: 182, r: 36, label: 'the oven flame turned blue' },
      { x: 480, y: 188, r: 36, label: 'the baker cat swapped its hat for a bow' },
      { x: 120, y: 304, r: 36, label: 'the teapot turned teal' },
      { x: 258, y: 314, r: 36, label: 'the cupcake frosting turned pink' },
      { x: 412, y: 306, r: 36, label: 'the counter plant blooms turned blue' },
    ],
  },
  {
    id: 'velvet-theatre', chapter: 'Chapter 8', short: 'Theatre',
    name: 'The Velvet Theatre', difficulty: 'Dramatic', seconds: 140,
    intro: 'Tonight: a play about a letter that arrives twice. Eleven shifts are waiting in the wings.',
    diffs: [
      { x: 84, y: 72, r: 38, label: 'the left curtain star turned gold' },
      { x: 206, y: 52, r: 36, label: 'one marquee bulb went dark' },
      { x: 340, y: 62, r: 36, label: 'the theatre mask emblem became a heart' },
      { x: 468, y: 78, r: 38, label: 'the right curtain tassel turned teal' },
      { x: 140, y: 186, r: 38, label: 'the actor bird costume turned scarlet' },
      { x: 234, y: 194, r: 36, label: 'the prop tree grew one more apple' },
      { x: 358, y: 186, r: 38, label: 'the stage moon is full, not crescent' },
      { x: 482, y: 200, r: 36, label: 'the spotlight beam turned violet' },
      { x: 124, y: 304, r: 36, label: 'the programme seal turned green' },
      { x: 270, y: 316, r: 36, label: 'the audience cat gained a red bow' },
      { x: 426, y: 308, r: 36, label: 'the popcorn bucket stripes turned blue' },
    ],
  },
  {
    id: 'balloon-depot', chapter: 'Chapter 9', short: 'Depot',
    name: 'The Balloon Depot', difficulty: 'High', seconds: 140,
    intro: 'Balloon post leaves at dawn, weather and owls permitting. Eleven shifts are packed in the baskets.',
    diffs: [
      { x: 88, y: 80, r: 42, label: 'the big balloon stripe turned teal' },
      { x: 214, y: 64, r: 36, label: 'the small balloon turned plum' },
      { x: 342, y: 76, r: 36, label: 'one more bird crossed the sky' },
      { x: 476, y: 90, r: 38, label: 'the tall balloon emblem became a heart' },
      { x: 106, y: 200, r: 38, label: 'the basket parcel ribbon turned green' },
      { x: 232, y: 212, r: 36, label: 'the pilot owl swapped its scarf for a bow' },
      { x: 356, y: 202, r: 36, label: 'one bunting flag turned orange' },
      { x: 484, y: 218, r: 36, label: 'the depot sign points the other way' },
      { x: 122, y: 322, r: 36, label: 'an extra letter waits on the crates' },
      { x: 264, y: 332, r: 36, label: "the depot cat lost its collar bell" },
      { x: 430, y: 322, r: 36, label: 'the platform plant blooms turned violet' },
    ],
  },
  {
    id: 'starlight-library', chapter: 'Chapter 10', short: 'Library',
    name: 'The Starlight Library', difficulty: 'Finale', seconds: 150,
    intro: 'The last room of the atlas, where undelivered letters become stories. Eleven shifts keep the shelves.',
    diffs: [
      { x: 86, y: 74, r: 38, label: 'the library window moon is full' },
      { x: 208, y: 56, r: 34, label: 'the middle lamp shade turned plum' },
      { x: 334, y: 72, r: 36, label: 'the library clock shows midnight' },
      { x: 470, y: 84, r: 38, label: 'the star chart gained a bright star' },
      { x: 100, y: 188, r: 38, label: 'one book spine turned gold' },
      { x: 226, y: 196, r: 36, label: 'the librarian owl gained a green bow' },
      { x: 352, y: 184, r: 36, label: 'the telescope band turned gold' },
      { x: 482, y: 202, r: 36, label: 'the shelf plant blooms turned pink' },
      { x: 122, y: 306, r: 38, label: 'the open book picture became a heart' },
      { x: 264, y: 316, r: 36, label: "the sleeping cat lost its collar bell" },
      { x: 426, y: 308, r: 36, label: 'the parcel seal turned violet' },
    ],
  },
];

export function totalDiffs() {
  return SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);
}

export function atlasProgress(bestFoundByScene) {
  let found = 0;
  SCENES.forEach((scene, i) => {
    found += Math.min(scene.diffs.length, bestFoundByScene[i] || 0);
  });
  return found;
}
