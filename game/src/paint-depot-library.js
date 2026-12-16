// Painters for the last chapters: the balloon depot and the starlight library.
// paint(ctx, alt) draws the same place twice; alt=true applies its hidden shifts,
// each one commented where it is painted so the picture and scenes.js agree.

import {
  fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart, leaf,
  plantInPot, bookRow, parcel, envelope, hangingLamp, wallClock, catSitting,
  bunting, stars, floorBoards,
} from './draw.js';

function hotAirBalloon(ctx, x, y, r, body, stripe, emblem) {
  ell(ctx, x, y, r, r * 1.12, body);
  ell(ctx, x, y, r * 0.42, r * 1.12, stripe);
  ell(ctx, x - r * 0.68, y, r * 0.2, r * 0.92, 'rgba(255,248,234,.5)');
  ell(ctx, x + r * 0.68, y, r * 0.2, r * 0.92, 'rgba(255,248,234,.5)');
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 1.12, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(90,61,34,.35)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  if (emblem === 'heart') heart(ctx, x, y + 2, r * 0.34, '#fff8ea');
  else if (emblem === 'star') star(ctx, x, y, r * 0.38, '#fff8ea');
  line(ctx, x - r * 0.55, y + r * 0.95, x - r * 0.34, y + r * 1.42, '#5a3d22', 2.6);
  line(ctx, x + r * 0.55, y + r * 0.95, x + r * 0.34, y + r * 1.42, '#5a3d22', 2.6);
  fillRR(ctx, x - r * 0.42, y + r * 1.42, r * 0.84, r * 0.62, 4, '#8a5f36');
  line(ctx, x - r * 0.42, y + r * 1.72, x + r * 0.42, y + r * 1.72, 'rgba(0,0,0,.3)', 2.6);
}

function owl(ctx, x, y, s, scarf, bow) {
  ell(ctx, x, y, 21 * s, 25 * s, '#8a6a4a');
  ell(ctx, x, y + 8 * s, 13 * s, 16 * s, '#f0e2cc');
  circ(ctx, x, y - 24 * s, 17 * s, '#9a7a54');
  poly(ctx, [[x - 15 * s, y - 34 * s], [x - 12 * s, y - 48 * s], [x - 3 * s, y - 38 * s]], '#8a6a4a');
  poly(ctx, [[x + 15 * s, y - 34 * s], [x + 12 * s, y - 48 * s], [x + 3 * s, y - 38 * s]], '#8a6a4a');
  circ(ctx, x - 7 * s, y - 26 * s, 6.4 * s, '#fff8ea');
  circ(ctx, x + 7 * s, y - 26 * s, 6.4 * s, '#fff8ea');
  circ(ctx, x - 7 * s, y - 26 * s, 3 * s, '#2b2118');
  circ(ctx, x + 7 * s, y - 26 * s, 3 * s, '#2b2118');
  poly(ctx, [[x - 4 * s, y - 18 * s], [x + 4 * s, y - 18 * s], [x, y - 12 * s]], '#e9a13b');
  ell(ctx, x - 20 * s, y + 2 * s, 8 * s, 16 * s, '#7a5a3c', 0.35);
  ell(ctx, x + 20 * s, y + 2 * s, 8 * s, 16 * s, '#7a5a3c', -0.35);
  if (bow) {
    ell(ctx, x - 9 * s, y - 44 * s, 9 * s, 6 * s, '#3e7d4e', -0.6);
    ell(ctx, x + 9 * s, y - 44 * s, 9 * s, 6 * s, '#4c8a5a', 0.6);
    circ(ctx, x, y - 44 * s, 4 * s, '#2f6b3e');
  } else if (scarf) {
    ctx.beginPath();
    ctx.arc(x, y - 10 * s, 14 * s, 0.15, Math.PI - 0.15);
    ctx.strokeStyle = scarf;
    ctx.lineWidth = 7 * s;
    ctx.stroke();
    fillRR(ctx, x + 8 * s, y - 8 * s, 9 * s, 20 * s, 3 * s, scarf);
  }
  line(ctx, x - 8 * s, y + 25 * s, x - 8 * s, y + 32 * s, '#e9a13b', 3 * s);
  line(ctx, x + 8 * s, y + 25 * s, x + 8 * s, y + 32 * s, '#e9a13b', 3 * s);
}

export function paintBalloonDepot(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 330, [[0, '#8ecae6'], [0.6, '#cfe8ef'], [1, '#f7ead2']]);
  circ(ctx, 520, 42, 22, '#f6c453');
  for (const [cx, cy, s] of [[150, 150, 0.9], [420, 150, 0.75], [280, 116, 0.6]]) {
    ell(ctx, cx, cy, 44 * s, 17 * s, 'rgba(255,248,234,.92)');
    ell(ctx, cx - 26 * s, cy + 6 * s, 28 * s, 13 * s, 'rgba(255,248,234,.92)');
    ell(ctx, cx + 28 * s, cy + 6 * s, 30 * s, 14 * s, 'rgba(255,248,234,.92)');
  }
  // Sky birds (shift: one more crosses).
  const birds = [[318, 62], [348, 50], [376, 64]];
  if (alt) birds.push([344, 84]);
  for (const [bx, by] of birds) {
    ctx.strokeStyle = '#3a4a5a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(bx - 9, by, 9, Math.PI * 1.15, Math.PI * 1.95);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(bx + 9, by, 9, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
  }
  poly(ctx, [[0, 330], [120, 282], [260, 318], [400, 278], [560, 322], [560, 420], [0, 420]], '#7db35c');
  floorBoards(ctx, 352, 560, 68, '#8a5f36', 'rgba(43,33,24,.4)');

  // Balloons (shifts: big stripe teal; small one plum; tall emblem heart).
  hotAirBalloon(ctx, 88, 80, 42, '#e05a4e', alt ? '#2a9a9e' : '#f7ead2', 'star');
  hotAirBalloon(ctx, 214, 64, 30, alt ? '#a06ab5' : '#f2b04e', alt ? '#7d4a8c' : '#c6453c', null);
  hotAirBalloon(ctx, 476, 90, 38, '#6aa8e0', '#f7ead2', alt ? 'heart' : 'star');
  hotAirBalloon(ctx, 330, 150, 22, '#b7e4a8', '#3e7d4e', null);

  // Depot platform, crates and the sign (shift: arrow flips).
  fillRR(ctx, 24, 330, 512, 12, 4, '#6e4a28');
  fillRR(ctx, 446, 196, 76, 30, 6, '#14555a');
  label(ctx, alt ? '← POST' : 'POST →', 484, 212, 15, '#f7ead2');
  line(ctx, 484, 226, 484, 330, '#5a3d22', 7);
  fillRR(ctx, 58, 300, 92, 34, 4, '#a8843f');
  line(ctx, 58, 317, 150, 317, 'rgba(0,0,0,.3)', 3);
  envelope(ctx, 76, 274, 52, 36, '#fff8ea', '#c6453c');
  if (alt) envelope(ctx, 88, 256, 52, 36, '#f7ead2', '#14555a');
  parcel(ctx, 158, 296, 58, 38, '#d9b380', '#7d4a8c');

  // Basket parcel (shift: ribbon green) under the big balloon's mooring.
  line(ctx, 88, 168, 106, 196, 'rgba(90,61,34,.7)', 2.6);
  parcel(ctx, 72, 182, 68, 42, '#d9b380', alt ? '#3e7d4e' : '#c6453c');
  // Pilot owl (shift: scarf -> bow) on its perch.
  line(ctx, 196, 262, 268, 262, '#5a3d22', 7);
  line(ctx, 232, 262, 232, 330, '#5a3d22', 7);
  owl(ctx, 232, 226, 1, '#c6453c', alt);
  label(ctx, 'Captain Hoot', 232, 286, 12, '#14555a', 'center', 'italic');
  // Bunting (shift: one flag turns orange).
  const flags = ['#f4a7c3', '#ffd166', '#8ecae6', '#b7e4a8', '#f4a7c3', '#ffd166', '#8ecae6'];
  if (alt) flags[3] = '#ef8354';
  bunting(ctx, 292, 182, 420, 176, 22, flags, 7);
  envelope(ctx, 330, 236, 48, 34, '#fff8ea', '#14555a');
  bookRow(ctx, 398, 330, [12, 14, 11], ['#c6453c', '#14555a', '#e9a13b'], 40);

  // Foreground: depot cat (shift: bell gone), plant (shift: blooms violet).
  catSitting(ctx, 264, 386, 0.92, '#e08a3c', '#c6453c', !alt);
  label(ctx, 'Biscuit, depot cat', 264, 410, 12, '#f7ead2', 'center', 'italic');
  plantInPot(ctx, 430, 344, 1, '#8c3b3b', '#3e7d4e', alt
    ? [[-17, -40, '#a06ab5'], [4, -54, '#c9a0dc'], [21, -36, '#a06ab5']]
    : [[-17, -40, '#f4a7c3'], [4, -54, '#ef7fa8'], [21, -36, '#f4a7c3']]);
  parcel(ctx, 478, 352, 62, 40, '#c8a06a', '#14555a');
  envelope(ctx, 36, 362, 52, 36, '#f7ead2', '#7d4a8c');
  label(ctx, 'balloon post · dawn departures', 120, 410, 12.5, '#f7ead2', 'center', 'italic');
}

export function paintStarlightLibrary(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 330, [[0, '#2c3568'], [1, '#1f2a52']]);
  ctx.fillStyle = 'rgba(255,248,234,.05)';
  for (let x = 14; x < 560; x += 44) ctx.fillRect(x, 0, 18, 330);
  floorBoards(ctx, 336, 560, 84, '#5a4632', 'rgba(0,0,0,.4)');
  ell(ctx, 280, 402, 220, 15, 'rgba(125,74,140,.5)');

  // Arched window (shift: crescent -> full moon).
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(38, 168);
  ctx.lineTo(38, 78);
  ctx.arc(86, 78, 48, Math.PI, 0);
  ctx.lineTo(134, 168);
  ctx.closePath();
  ctx.clip();
  vgrad(ctx, 38, 26, 96, 142, [[0, '#101c3f'], [1, '#2c4a7c']]);
  stars(ctx, 97, 44, 300, 160);
  circ(ctx, 86, 74, 19, '#ffe9a8');
  if (!alt) circ(ctx, 97, 68, 16, '#16264d');
  else { circ(ctx, 80, 68, 3.6, '#ecd28f'); circ(ctx, 93, 82, 2.8, '#ecd28f'); }
  poly(ctx, [[38, 168], [74, 132], [106, 152], [134, 126], [134, 168]], '#0c1c30');
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(38, 168);
  ctx.lineTo(38, 78);
  ctx.arc(86, 78, 48, Math.PI, 0);
  ctx.lineTo(134, 168);
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 7;
  ctx.stroke();
  line(ctx, 86, 32, 86, 168, '#5a3d22', 5);
  fillRR(ctx, 30, 168, 112, 10, 3, '#6e4a28');

  hangingLamp(ctx, 160, 0, 24, '#c6453c', true);
  hangingLamp(ctx, 208, 0, 16, alt ? '#7d4a8c' : '#2a7a80', true);
  hangingLamp(ctx, 256, 0, 24, '#c6453c', true);
  wallClock(ctx, 334, 72, 32, alt ? 0 : (10 / 12) * Math.PI * 2,
    alt ? 0 : (10 / 60) * Math.PI * 2, '#5a3d22');

  // Star chart (shift: one bright star joins).
  fillRR(ctx, 404, 26, 132, 104, 7, '#16264d');
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 3;
  ctx.strokeRect(404, 26, 132, 104);
  const chart = [[428, 104], [452, 76], [478, 92], [502, 58], [518, 88]];
  ctx.strokeStyle = 'rgba(190,227,234,.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  chart.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.stroke();
  for (const [px, py] of chart) star(ctx, px, py, 7, '#ffeec2', 4);
  if (alt) star(ctx, 470, 48, 13, '#ffd166', 4);
  label(ctx, 'winter post route', 470, 120, 11.5, '#bfe3ea', 'center', 'italic');

  // Bookshelves (shift: one spine turns gold).
  for (const shelfY of [238, 322]) {
    fillRR(ctx, 28, shelfY, 150, 9, 3, '#6e4a28');
  }
  const spineColors = ['#c6453c', '#14555a', '#3e7d4e', '#7d4a8c', '#2a7a80', '#8c3b3b', '#14555a'];
  if (alt) spineColors[3] = '#f6c453';
  bookRow(ctx, 38, 238, [16, 13, 18, 14, 16, 13, 15], spineColors, 52);
  bookRow(ctx, 38, 322, [14, 17, 12, 16, 14, 13], ['#2a7a80', '#e9a13b', '#c6453c', '#14555a', '#7d4a8c', '#3e7d4e'], 50);
  fillRR(ctx, 28, 154, 150, 9, 3, '#6e4a28');
  bookRow(ctx, 38, 154, [13, 15, 12, 16], ['#14555a', '#c6453c', '#e9a13b', '#3e7d4e'], 42);
  plantInPot(ctx, 150, 146, 0.55, '#c6453c', '#3e7d4e', [[-10, -28, '#ffd166'], [12, -34, '#f4a7c3']]);

  // Librarian owl (shift: green bow arrives) at the reading desk.
  fillRR(ctx, 196, 246, 150, 12, 4, '#8a5f36');
  ctx.fillStyle = '#54391f';
  ctx.fillRect(206, 258, 10, 58);
  ctx.fillRect(326, 258, 10, 58);
  owl(ctx, 226, 212, 0.95, '#14555a', alt);
  label(ctx, 'Miss Quill', 226, 282, 12, '#e8d9b8', 'center', 'italic');
  bookRow(ctx, 282, 246, [12, 14, 11], ['#7d4a8c', '#c6453c', '#14555a'], 38);
  envelope(ctx, 252, 216, 42, 30, '#fff8ea', '#c6453c');

  // Telescope (shift: band turns gold).
  line(ctx, 352, 330, 330, 252, '#5a3d22', 6);
  line(ctx, 352, 330, 378, 252, '#5a3d22', 6);
  line(ctx, 352, 330, 352, 258, '#5a3d22', 6);
  ctx.save();
  ctx.translate(352, 208);
  ctx.rotate(-0.62);
  fillRR(ctx, -58, -13, 116, 26, 12, '#14555a');
  fillRR(ctx, 18, -15, 20, 30, 6, alt ? '#f6c453' : '#8a97a5');
  fillRR(ctx, 48, -10, 18, 20, 6, '#2b2118');
  circ(ctx, 64, 0, 8, '#8ecae6');
  fillRR(ctx, -72, -8, 16, 16, 5, '#c9a45c');
  ctx.restore();
  circ(ctx, 352, 240, 10, '#5a3d22');

  // Right shelf plant (shift: blooms pink) and globe.
  fillRR(ctx, 420, 238, 124, 9, 3, '#6e4a28');
  plantInPot(ctx, 482, 222, 0.9, '#14555a', '#3e7d4e', alt
    ? [[-15, -36, '#ef7fa8'], [4, -50, '#f4a7c3'], [19, -32, '#ef7fa8']]
    : [[-15, -36, '#8ecae6'], [4, -50, '#bfe3ea'], [19, -32, '#8ecae6']]);
  circ(ctx, 438, 206, 24, '#6aa8e0');
  ell(ctx, 430, 198, 11, 8, '#3e7d4e', -0.5);
  ell(ctx, 448, 216, 9, 7, '#4c8a5a', 0.6);
  line(ctx, 438, 230, 438, 238, '#5a3d22', 5);
  bookRow(ctx, 424, 322, [13, 11, 15, 12], ['#c6453c', '#14555a', '#e9a13b', '#7d4a8c'], 44);
  fillRR(ctx, 414, 322, 110, 8, 3, '#6e4a28');

  // Reading table: open book (shift: picture star -> heart), sleeping cat
  // (shift: bell gone), parcel (shift: seal violet).
  fillRR(ctx, 64, 338, 432, 10, 3, '#6e4a28');
  poly(ctx, [[122, 306], [76, 292], [76, 332], [122, 340]], '#fff8ea');
  poly(ctx, [[122, 306], [168, 292], [168, 332], [122, 340]], '#f7ead2');
  line(ctx, 122, 306, 122, 340, '#c9a45c', 3);
  if (alt) heart(ctx, 122, 314, 13, '#c6453c');
  else star(ctx, 122, 312, 14, '#e9a13b');
  for (const ly of [306, 316, 326]) {
    line(ctx, 84, ly, 112, ly + 4, 'rgba(90,61,34,.45)', 2.2);
    line(ctx, 132, ly + 4, 160, ly, 'rgba(90,61,34,.45)', 2.2);
  }
  catSitting(ctx, 264, 360, 0.85, '#5a6274', '#c6453c', !alt);
  label(ctx, 'Ink, asleep on duty', 264, 398, 12, '#e8d9b8', 'center', 'italic');
  parcel(ctx, 392, 286, 68, 44, '#d9b380', '#14555a');
  circ(ctx, 426, 308, 10, alt ? '#7d4a8c' : '#c6453c');
  star(ctx, 426, 308, 5.5, '#fff8ea', 4);
  envelope(ctx, 316, 306, 48, 34, '#fff8ea', '#14555a');
  bunting(ctx, 150, 120, 300, 112, 18, ['#f4a7c3', '#ffd166', '#8ecae6'], 6);
}
