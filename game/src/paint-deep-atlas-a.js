// Deep-atlas painters, part one: the Stamp Garden, the Clockwork Post Train,
// the Kite Post and the Snow Globe Sorting. Each painter draws the same scene
// twice; `alt` flips exactly the fifteen registered shifts and nothing else,
// on the shared 5x3 grid (x 72/168/280/392/488, y 76/198/314).

import {
  rr, fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart,
  leaf, flower, plantInPot, parcel, envelope, wallClock, catSitting,
  bird, gear, bunting, stars, floorBoards,
} from './draw.js';

function sunWithRays(ctx, x, y, r, rays, body) {
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    line(ctx, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4),
      x + Math.cos(a) * (r + 15), y + Math.sin(a) * (r + 15), '#e9a13b', 4);
  }
  circ(ctx, x, y, r, body);
  circ(ctx, x - r * 0.32, y - r * 0.1, 2.6, '#7a4a00');
  circ(ctx, x + r * 0.32, y - r * 0.1, 2.6, '#7a4a00');
  ctx.beginPath();
  ctx.arc(x, y + r * 0.08, r * 0.42, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#7a4a00';
  ctx.lineWidth = 2.6;
  ctx.stroke();
}

function moonShape(ctx, x, y, r, full, sky) {
  circ(ctx, x, y, r, '#ffeec2');
  circ(ctx, x - r * 0.34, y - r * 0.22, r * 0.16, '#e8d29a');
  circ(ctx, x + r * 0.3, y + r * 0.34, r * 0.12, '#e8d29a');
  if (!full) circ(ctx, x + r * 0.52, y - r * 0.3, r * 0.86, sky);
}

function signBoard(ctx, x, y, text, board, ink) {
  line(ctx, x, y + 14, x, y + 44, '#5a3d22', 6);
  fillRR(ctx, x - 44, y - 18, 88, 34, 6, board);
  rr(ctx, x - 44, y - 18, 88, 34, 6);
  ctx.strokeStyle = 'rgba(43,33,24,.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  label(ctx, text, x, y - 1, text.length > 2 ? 17 : 22, ink);
}

function bowAt(ctx, x, y, s, color) {
  poly(ctx, [[x, y], [x - 13 * s, y - 8 * s], [x - 13 * s, y + 8 * s]], color);
  poly(ctx, [[x, y], [x + 13 * s, y - 8 * s], [x + 13 * s, y + 8 * s]], color);
  circ(ctx, x, y, 4.4 * s, color);
}

function owlOnPerch(ctx, x, y, s, body, belly, wear) {
  // y is the perch line; wear is 'scarf', 'bow' or null.
  line(ctx, x - 30 * s, y, x + 30 * s, y, '#5a3d22', 5 * s);
  ell(ctx, x, y - 30 * s, 23 * s, 30 * s, body);
  ell(ctx, x, y - 22 * s, 14 * s, 20 * s, belly);
  circ(ctx, x - 9 * s, y - 50 * s, 8.5 * s, '#fff8ea');
  circ(ctx, x + 9 * s, y - 50 * s, 8.5 * s, '#fff8ea');
  circ(ctx, x - 9 * s, y - 50 * s, 3.6 * s, '#2b2118');
  circ(ctx, x + 9 * s, y - 50 * s, 3.6 * s, '#2b2118');
  poly(ctx, [[x - 4 * s, y - 42 * s], [x + 4 * s, y - 42 * s], [x, y - 36 * s]], '#e9a13b');
  poly(ctx, [[x - 18 * s, y - 62 * s], [x - 12 * s, y - 74 * s], [x - 4 * s, y - 62 * s]], body);
  poly(ctx, [[x + 18 * s, y - 62 * s], [x + 12 * s, y - 74 * s], [x + 4 * s, y - 62 * s]], body);
  ell(ctx, x - 22 * s, y - 28 * s, 7 * s, 16 * s, body, 0.35);
  ell(ctx, x + 22 * s, y - 28 * s, 7 * s, 16 * s, body, -0.35);
  if (wear === 'scarf') {
    fillRR(ctx, x - 16 * s, y - 38 * s, 32 * s, 9 * s, 4 * s, '#c6453c');
    fillRR(ctx, x + 6 * s, y - 30 * s, 9 * s, 20 * s, 3 * s, '#c6453c');
  } else if (wear === 'bow') {
    bowAt(ctx, x + 14 * s, y - 64 * s, s, '#3e7d4e');
  }
}

function butterflyAt(ctx, x, y, s, wing) {
  ell(ctx, x - 13 * s, y - 8 * s, 14 * s, 9 * s, wing, -0.6);
  ell(ctx, x + 13 * s, y - 8 * s, 14 * s, 9 * s, wing, 0.6);
  ell(ctx, x - 11 * s, y + 8 * s, 11 * s, 7 * s, wing, 0.5);
  ell(ctx, x + 11 * s, y + 8 * s, 11 * s, 7 * s, wing, -0.5);
  ell(ctx, x, y, 4 * s, 15 * s, '#2b2118');
  line(ctx, x, y - 13 * s, x - 9 * s, y - 24 * s, '#2b2118', 2);
  line(ctx, x, y - 13 * s, x + 9 * s, y - 24 * s, '#2b2118', 2);
  circ(ctx, x - 13 * s, y - 9 * s, 3.4 * s, '#fff8ea');
  circ(ctx, x + 13 * s, y - 9 * s, 3.4 * s, '#fff8ea');
}

function appleTree(ctx, x, groundY, s, leafColor, apples) {
  fillRR(ctx, x - 6 * s, groundY - 52 * s, 12 * s, 52 * s, 4 * s, '#6b4a2b');
  circ(ctx, x, groundY - 78 * s, 40 * s, leafColor);
  circ(ctx, x - 30 * s, groundY - 58 * s, 27 * s, leafColor);
  circ(ctx, x + 30 * s, groundY - 58 * s, 27 * s, leafColor);
  const spots = [[-24, -88], [16, -98], [30, -66], [-6, -66], [-34, -52], [8, -80]];
  for (let i = 0; i < apples; i++) {
    const [dx, dy] = spots[i % spots.length];
    circ(ctx, x + dx * s, groundY + dy * s, 7 * s, '#c6453c');
    leaf(ctx, x + dx * s, groundY + (dy - 6) * s, 9 * s, -0.7, '#3e7d4e');
  }
}

function benchWithBook(ctx, x, y, withBook) {
  fillRR(ctx, x - 46, y - 34, 92, 10, 3, '#8a6a3b');
  fillRR(ctx, x - 46, y - 12, 92, 10, 3, '#a07c46');
  fillRR(ctx, x - 40, y - 2, 8, 26, 2, '#5a3d22');
  fillRR(ctx, x + 32, y - 2, 8, 26, 2, '#5a3d22');
  if (withBook) {
    fillRR(ctx, x - 16, y - 26, 34, 14, 2, '#7d4a8c');
    fillRR(ctx, x - 13, y - 24, 28, 10, 1, '#fff8ea');
    line(ctx, x + 1, y - 24, x + 1, y - 14, '#c9a45c', 2);
  }
}

function lanternPost(ctx, x, groundY, lit, glowColor) {
  line(ctx, x, groundY, x, groundY - 74, '#2b2118', 6);
  if (lit) {
    const g = ctx.createRadialGradient(x, groundY - 92, 3, x, groundY - 92, 52);
    g.addColorStop(0, glowColor);
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 52, groundY - 144, 104, 104);
  }
  fillRR(ctx, x - 15, groundY - 110, 30, 38, 6, lit ? '#ffe9a8' : '#9aa5b1');
  rr(ctx, x - 15, groundY - 110, 30, 38, 6);
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 3;
  ctx.stroke();
  poly(ctx, [[x - 20, groundY - 110], [x + 20, groundY - 110], [x, groundY - 128]], '#2b2118');
  circ(ctx, x, groundY - 91, 7, lit ? '#f6c453' : '#6b7684');
}

function fenceFlags(ctx, x, y, oddColor) {
  const colors = ['#c6453c', '#e9a13b', '#3e7d4e', '#8ecae6'];
  line(ctx, x - 52, y - 26, x + 52, y - 26, '#5a3d22', 4);
  line(ctx, x - 52, y + 4, x + 52, y + 4, '#5a3d22', 4);
  for (let i = 0; i < 5; i++) {
    const fx = x - 44 + i * 22;
    fillRR(ctx, fx - 3, y - 34, 6, 52, 2, '#8a6a3b');
    poly(ctx, [[fx + 3, y - 34], [fx + 19, y - 27], [fx + 3, y - 19]],
      i === 2 ? oddColor : colors[i % colors.length]);
  }
}

function cocoaMug(ctx, x, y, steamHeart) {
  fillRR(ctx, x - 26, y - 8, 52, 42, 8, '#c6453c');
  ctx.beginPath();
  ctx.arc(x + 32, y + 12, 13, -1.2, 1.2);
  ctx.strokeStyle = '#c6453c';
  ctx.lineWidth = 7;
  ctx.stroke();
  ell(ctx, x, y - 8, 26, 7, '#6b4a2b');
  ell(ctx, x - 8, y - 10, 9, 4, '#fff8ea');
  ell(ctx, x + 9, y - 9, 7, 3.4, '#fff8ea');
  if (steamHeart) {
    heart(ctx, x, y - 34, 13, 'rgba(255,248,234,.92)');
  } else {
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 20);
    ctx.quadraticCurveTo(x - 16, y - 34, x - 7, y - 46);
    ctx.moveTo(x + 9, y - 20);
    ctx.quadraticCurveTo(x + 2, y - 34, x + 10, y - 46);
    ctx.strokeStyle = 'rgba(255,248,234,.85)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  star(ctx, x, y + 14, 9, '#ffeec2');
}

// Chapter 11 — The Stamp Garden
export function paintStampGarden(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#1d3a5f'], [0.55, '#2a5a6b'], [1, '#173d33']]);
  stars(ctx, 1101, 70, 560, 240);
  floorBoards(ctx, 348, 560, 72, '#1e4d3a', 'rgba(0,0,0,.25)');
  ell(ctx, 280, 356, 300, 26, 'rgba(255,238,194,.10)');
  // Row 1
  sunWithRays(ctx, 72, 76, 24, alt ? 6 : 8, '#f6c453');
  butterflyAt(ctx, 168, 76, 1.15, alt ? '#9b6dd6' : '#ef7fa8');
  signBoard(ctx, 280, 76, alt ? 'B' : 'A', '#fff8ea', '#14555a');
  bird(ctx, 372, 70, 0.95, '#8ecae6', '#5b8fb9');
  bird(ctx, 412, 92, 0.8, '#f4a7c3', '#d67ba0', -1);
  if (alt) bird(ctx, 392, 48, 0.7, '#b7e4a8', '#7db35c');
  moonShape(ctx, 488, 76, 26, alt, '#1d3a5f');
  // Row 2
  line(ctx, 72, 348, 72, 232, '#3e7d4e', 7);
  leaf(ctx, 72, 300, 34, -0.5, '#3e7d4e');
  leaf(ctx, 72, 322, 30, Math.PI + 0.5, '#356b43');
  fillRR(ctx, 72 - 34, 198 - 34, 68, 68, 6, alt ? '#2a9d8f' : '#ef7fa8');
  rr(ctx, 72 - 34, 198 - 34, 68, 68, 6);
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = '#fff8ea';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  flower(ctx, 72, 198, 17, '#fff8ea', '#f6c453');
  // post snail
  ell(ctx, 168, 224, 40, 13, '#b7e4a8');
  circ(ctx, 152, 202, 27, '#e9a13b');
  ctx.beginPath();
  ctx.arc(152, 202, 17, 0, Math.PI * 2);
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(152, 202, 8, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 196, 214, 204, 192, '#7db35c', 4);
  line(ctx, 206, 214, 218, 196, '#7db35c', 4);
  circ(ctx, 205, 190, 5, '#2b2118');
  circ(ctx, 219, 194, 5, '#2b2118');
  envelope(ctx, 132, 158, 40, 27, '#fff8ea', '#c6453c');
  if (alt) {
    fillRR(ctx, 192, 176, 26, 7, 3, '#7d4a8c');
    fillRR(ctx, 197, 160, 16, 17, 3, '#7d4a8c');
  }
  // fountain
  ell(ctx, 280, 246, 52, 14, '#8a6a3b');
  ell(ctx, 280, 242, 46, 11, alt ? '#4a90d9' : '#8ecae6');
  line(ctx, 280, 242, 280, 196, '#8a6a3b', 8);
  ell(ctx, 280, 196, 30, 9, '#a07c46');
  ell(ctx, 280, 193, 24, 7, alt ? '#4a90d9' : '#8ecae6');
  ctx.beginPath();
  ctx.moveTo(280, 186);
  ctx.quadraticCurveTo(256, 150, 248, 196);
  ctx.moveTo(280, 186);
  ctx.quadraticCurveTo(304, 150, 312, 196);
  ctx.strokeStyle = alt ? 'rgba(74,144,217,.9)' : 'rgba(190,230,250,.9)';
  ctx.lineWidth = 4;
  ctx.stroke();
  circ(ctx, 280, 180, 7, alt ? '#4a90d9' : '#bfe6fa');
  appleTree(ctx, 392, 252, 0.92, '#2f6b43', alt ? 5 : 4);
  // birdhouse
  line(ctx, 488, 348, 488, 238, '#5a3d22', 7);
  fillRR(ctx, 488 - 27, 198 - 24, 54, 56, 5, '#c97b1e');
  poly(ctx, [[488 - 34, 198 - 24], [488 + 34, 198 - 24], [488, 198 - 50]], '#8a4b2b');
  circ(ctx, 488, 198 - 2, 11, '#3a2405');
  line(ctx, 488 - 12, 198 + 18, 488 + 12, 198 + 18, '#5a3d22', 4);
  if (alt) heart(ctx, 488, 198 + 12, 8, '#c6453c');
  else star(ctx, 488, 198 + 12, 9, '#ffeec2');
  // Row 3
  plantInPot(ctx, 72, 322, 1.05, '#b5651d', '#3e7d4e',
    [[-14, -34, '#ef7fa8'], [12, -40, '#f4a7c3'], [0, -24, '#ef7fa8']]);
  if (alt) {
    circ(ctx, 58, 336, 4, '#fff8ea');
    circ(ctx, 72, 344, 4, '#fff8ea');
    circ(ctx, 86, 336, 4, '#fff8ea');
  }
  catSitting(ctx, 168, 352, 0.95, '#8a8f98', '#c6453c', !alt);
  benchWithBook(ctx, 280, 338, !alt);
  lanternPost(ctx, 392, 356, alt, 'rgba(255,214,120,.8)');
  fenceFlags(ctx, 488, 322, alt ? '#e07a2b' : '#3e7d4e');
}

// Chapter 12 — The Clockwork Post Train
export function paintClockworkPostTrain(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#232946'], [0.6, '#3b3f63'], [1, '#2b2118']]);
  stars(ctx, 1202, 60, 560, 200);
  fillRR(ctx, 0, 300, 560, 120, 0, '#4a3b2c');
  line(ctx, 0, 356, 560, 356, '#8a6a3b', 5);
  line(ctx, 0, 372, 560, 372, '#8a6a3b', 5);
  for (let x = 14; x < 560; x += 42) line(ctx, x, 350, x - 8, 378, '#5a3d22', 7);
  // station roof line
  poly(ctx, [[0, 130], [560, 130], [560, 112], [0, 112]], '#5a3d22');
  // Row 1
  wallClock(ctx, 72, 76, 30, alt ? 5.2 : 2.6, alt ? 0.4 : 3.4, '#c97b1e');
  // locomotive front
  fillRR(ctx, 168 - 46, 76 - 26, 92, 52, 10, '#14555a');
  fillRR(ctx, 168 - 46, 76 + 6, 92, 12, 4, alt ? '#2a9d8f' : '#c6453c');
  circ(ctx, 168 - 24, 76 - 6, 11, '#ffe9a8');
  ring(ctx, 168 - 24, 76 - 6, 11, '#2b2118', 3);
  fillRR(ctx, 168 + 8, 76 - 20, 30, 26, 4, '#0d3d44');
  fillRR(ctx, 168 + 13, 76 - 15, 20, 16, 3, '#8ecae6');
  // carriage windows
  fillRR(ctx, 280 - 48, 76 - 28, 96, 56, 8, '#7d4a8c');
  for (let i = 0; i < 3; i++) {
    const wx = 280 - 32 + i * 32;
    const lit = alt && i === 1;
    fillRR(ctx, wx - 11, 76 - 16, 22, 30, 4, lit ? '#ffe9a8' : '#3b3f63');
    if (lit) circ(ctx, wx, 76 - 1, 6, '#f6c453');
  }
  // signal sign
  line(ctx, 392, 130, 392, 52, '#2b2118', 6);
  fillRR(ctx, 392 - 30, 76 - 15, 60, 30, 6, '#fff8ea');
  poly(ctx, alt
    ? [[392 - 18, 76], [392 + 8, 76 - 9], [392 + 8, 76 + 9]]
    : [[392 + 18, 76], [392 - 8, 76 - 9], [392 - 8, 76 + 9]], '#c6453c');
  fillRR(ctx, alt ? 392 + 8 : 392 - 20, 76 - 4, 12, 8, 2, '#c6453c');
  circ(ctx, 392, 44, 7, '#c6453c');
  circ(ctx, 392, 44, 3, '#ffe9a8');
  // steam puffs
  circ(ctx, 462, 92, 15, 'rgba(255,248,234,.85)');
  circ(ctx, 488, 76, 19, 'rgba(255,248,234,.92)');
  circ(ctx, 516, 92, 14, 'rgba(255,248,234,.8)');
  if (alt) circ(ctx, 488, 44, 13, 'rgba(255,248,234,.95)');
  // Row 2
  owlOnPerch(ctx, 72, 252, 1.0, '#8a6a3b', '#e8d9b8', alt ? 'bow' : 'scarf');
  fillRR(ctx, 72 - 40, 252, 80, 12, 3, '#5a3d22');
  // suitcase
  fillRR(ctx, 168 - 42, 198 - 28, 84, 58, 9, '#b5651d');
  fillRR(ctx, 168 - 42, 198 - 6, 84, 8, 2, '#8a4b2b');
  ctx.beginPath();
  ctx.arc(168, 198 - 28, 16, Math.PI, 0);
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 6;
  ctx.stroke();
  star(ctx, 168 - 24, 198 + 14, 9, '#ffeec2');
  if (alt) {
    circ(ctx, 168 + 8, 198 - 16, 5, '#fff8ea');
    circ(ctx, 168 + 26, 198 + 2, 5, '#fff8ea');
    circ(ctx, 168 - 4, 198 + 16, 5, '#fff8ea');
    circ(ctx, 168 + 30, 198 + 20, 4, '#fff8ea');
  }
  signBoard(ctx, 280, 198, alt ? 'NORTH' : 'SOUTH', '#14555a', '#fff8ea');
  gear(ctx, 392, 198, 34, 10, alt ? '#c97b1e' : '#8a8f98', '#3b3f63', 0.3);
  lanternPost(ctx, 488, 268, true, alt ? 'rgba(142,202,230,.85)' : 'rgba(255,214,120,.8)');
  if (alt) circ(ctx, 488, 268 - 91, 7, '#8ecae6');
  // Row 3
  catSitting(ctx, 72, 352, 0.95, '#d98e4a', '#14555a', true);
  if (alt) bowAt(ctx, 72 + 15, 352 - 84, 0.95, '#c6453c');
  // trolley parcel
  line(ctx, 128, 348, 208, 348, '#2b2118', 5);
  circ(ctx, 140, 356, 8, '#2b2118');
  circ(ctx, 196, 356, 8, '#2b2118');
  parcel(ctx, 168 - 34, 314 - 26, 68, 52, '#d9b380', alt ? '#3e7d4e' : '#c6453c');
  // roof birds
  bird(ctx, 252, 322, 0.85, '#8ecae6', '#5b8fb9');
  bird(ctx, 306, 330, 0.75, '#f4a7c3', '#d67ba0', -1);
  if (alt) bird(ctx, 280, 300, 0.65, '#b7e4a8', '#7db35c');
  line(ctx, 226, 338, 334, 338, '#5a3d22', 5);
  // poster
  fillRR(ctx, 392 - 30, 314 - 38, 60, 76, 4, '#fff8ea');
  rr(ctx, 392 - 30, 314 - 38, 60, 76, 4);
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.setLineDash([]);
  if (alt) heart(ctx, 392, 314 - 10, 15, '#c6453c');
  else star(ctx, 392, 314 - 10, 16, '#e9a13b');
  label(ctx, 'POST', 392, 314 + 24, 14, '#14555a');
  plantInPot(ctx, 488, 330, 1.0, '#7d4a8c', '#3e7d4e',
    alt
      ? [[-14, -34, '#9b6dd6'], [12, -40, '#b79ce0'], [0, -24, '#9b6dd6']]
      : [[-14, -34, '#ef7fa8'], [12, -40, '#f4a7c3'], [0, -24, '#ef7fa8']]);
}

// Chapter 13 — The Kite Post
export function paintKitePost(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#7ec8e3'], [0.55, '#bfe6fa'], [1, '#e8f6e9']]);
  ell(ctx, 130, 400, 320, 90, '#7db35c');
  ell(ctx, 470, 410, 300, 80, '#6aa84f');
  // Row 1
  poly(ctx, [[72, 30], [112, 76], [72, 122], [32, 76]], alt ? '#2a9d8f' : '#c6453c');
  poly(ctx, [[72, 30], [112, 76], [72, 76]], 'rgba(255,255,255,.28)');
  line(ctx, 72, 30, 72, 122, 'rgba(43,33,24,.35)', 2);
  line(ctx, 32, 76, 112, 76, 'rgba(43,33,24,.35)', 2);
  star(ctx, 72, 76, 11, '#ffeec2');
  ctx.beginPath();
  ctx.moveTo(72, 122);
  ctx.quadraticCurveTo(96, 170, 80, 214);
  ctx.strokeStyle = 'rgba(43,33,24,.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // kite tail bows
  poly(ctx, [[168, 34], [196, 66], [168, 98], [140, 66]], '#e9a13b');
  star(ctx, 168, 66, 9, '#fff8ea');
  const bows = alt ? 4 : 3;
  for (let i = 0; i < bows; i++) {
    bowAt(ctx, 168 + (i % 2 === 0 ? -7 : 7), 108 + i * 17, 0.8,
      ['#c6453c', '#2a9d8f', '#7d4a8c', '#ef7fa8'][i % 4]);
  }
  // round kite
  circ(ctx, 280, 76, 34, '#7d4a8c');
  circ(ctx, 280, 76, 26, '#9b6dd6');
  if (alt) heart(ctx, 280, 76, 15, '#fff8ea');
  else star(ctx, 280, 76, 16, '#ffeec2');
  ctx.beginPath();
  ctx.moveTo(280, 110);
  ctx.quadraticCurveTo(258, 150, 272, 188);
  ctx.strokeStyle = 'rgba(43,33,24,.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  bird(ctx, 368, 70, 0.9, '#14555a', '#0d3d44');
  bird(ctx, 416, 94, 0.75, '#c6453c', '#9c352e', -1);
  if (alt) bird(ctx, 392, 46, 0.65, '#e9a13b', '#c97b1e');
  // cloud
  if (alt) {
    heart(ctx, 488, 70, 30, '#ffffff');
    ell(ctx, 462, 92, 26, 13, '#ffffff');
    ell(ctx, 514, 92, 24, 12, '#ffffff');
  } else {
    ell(ctx, 488, 76, 42, 20, '#ffffff');
    circ(ctx, 466, 66, 20, '#ffffff');
    circ(ctx, 492, 58, 24, '#ffffff');
    circ(ctx, 516, 68, 17, '#ffffff');
  }
  // Row 2: fox with string
  ell(ctx, 72, 232, 26, 20, '#e07a2b');
  circ(ctx, 72, 202, 19, '#e07a2b');
  poly(ctx, [[58, 192], [56, 172], [70, 186]], '#e07a2b');
  poly(ctx, [[86, 192], [88, 172], [74, 186]], '#e07a2b');
  ell(ctx, 72, 212, 11, 8, '#fff8ea');
  circ(ctx, 65, 200, 2.6, '#2b2118');
  circ(ctx, 79, 200, 2.6, '#2b2118');
  circ(ctx, 72, 208, 3.4, '#2b2118');
  ctx.beginPath();
  ctx.moveTo(96, 238);
  ctx.quadraticCurveTo(128, 232, 124, 206);
  ctx.strokeStyle = '#e07a2b';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.stroke();
  circ(ctx, 124, 204, 8, '#fff8ea');
  if (alt) bowAt(ctx, 88, 186, 0.9, '#2a9d8f');
  else {
    fillRR(ctx, 56, 216, 32, 9, 4, '#2a9d8f');
    fillRR(ctx, 80, 224, 9, 20, 3, '#2a9d8f');
  }
  // spool
  fillRR(ctx, 168 - 20, 198 - 30, 40, 10, 3, '#8a6a3b');
  fillRR(ctx, 168 - 20, 198 + 20, 40, 10, 3, '#8a6a3b');
  fillRR(ctx, 168 - 14, 198 - 20, 28, 40, 3, alt ? '#7d4a8c' : '#c6453c');
  for (let i = 0; i < 4; i++) line(ctx, 168 - 14, 198 - 12 + i * 9, 168 + 14, 198 - 12 + i * 9, 'rgba(255,248,234,.5)', 2.4);
  // mail basket
  poly(ctx, [[280 - 42, 214], [280 + 42, 214], [280 + 32, 254], [280 - 32, 254]], '#b5651d');
  line(ctx, 280 - 42, 228, 280 + 42, 228, 'rgba(43,33,24,.3)', 3);
  envelope(ctx, 280 - 34, 182, 44, 30, '#fff8ea', '#c6453c');
  envelope(ctx, 280 + 2, 188, 40, 27, '#f7ead2', '#14555a');
  if (alt) envelope(ctx, 280 - 18, 162, 42, 28, '#ffffff', '#e9a13b');
  appleTree(ctx, 392, 262, 0.95, alt ? '#e07a2b' : '#3e7d4e', 3);
  // windsock
  line(ctx, 488, 268, 488, 168, '#5a3d22', 6);
  const dir = alt ? -1 : 1;
  poly(ctx, [[488, 176], [488 + dir * 46, 186], [488 + dir * 46, 200], [488, 198]], '#e07a2b');
  poly(ctx, [[488 + dir * 15, 179], [488 + dir * 30, 183], [488 + dir * 30, 197], [488 + dir * 15, 196]], '#fff8ea');
  // Row 3
  sunWithRays(ctx, 72, 314, 23, alt ? 6 : 8, '#f6c453');
  if (!alt) {
    poly(ctx, [[168, 286], [192, 314], [168, 342], [144, 314]], '#2a9d8f');
    star(ctx, 168, 314, 8, '#ffeec2');
  } else {
    ell(ctx, 168, 332, 34, 10, 'rgba(43,33,24,.14)');
  }
  // picnic rug + butterfly
  fillRR(ctx, 280 - 48, 330, 96, 34, 5, '#c6453c');
  for (let i = 0; i < 4; i++) fillRR(ctx, 280 - 48 + i * 24, 330, 12, 34, 0, 'rgba(255,248,234,.55)');
  parcel(ctx, 280 - 20, 300, 40, 30, '#d9b380', '#14555a');
  if (alt) butterflyAt(ctx, 280, 282, 0.85, '#9b6dd6');
  const flowers = alt ? 5 : 4;
  const fspots = [[356, 336], [392, 322], [428, 338], [374, 352], [410, 354]];
  for (let i = 0; i < flowers; i++) {
    line(ctx, fspots[i][0], fspots[i][1] + 14, fspots[i][0], fspots[i][1], '#3e7d4e', 3);
    flower(ctx, fspots[i][0], fspots[i][1], 9, ['#ef7fa8', '#f6c453', '#9b6dd6', '#fff8ea', '#e07a2b'][i], '#c6453c');
  }
  signBoard(ctx, 488, 314, alt ? 'FLY' : 'POST', '#fff8ea', '#c6453c');
}

// Chapter 14 — The Snow Globe Sorting
export function paintSnowGlobe(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#2b3a67'], [0.6, '#49608f'], [1, '#dfeaf5']]);
  stars(ctx, 1404, 55, 560, 190);
  ell(ctx, 280, 428, 340, 92, '#f4f9fd');
  ell(ctx, 90, 392, 180, 46, '#e8f1f9');
  ell(ctx, 480, 396, 190, 48, '#e8f1f9');
  // Row 1: pine with ornaments
  const pine = (x, baseY, s, orn) => {
    fillRR(ctx, x - 6 * s, baseY - 18 * s, 12 * s, 18 * s, 3, '#6b4a2b');
    poly(ctx, [[x - 40 * s, baseY - 14 * s], [x + 40 * s, baseY - 14 * s], [x, baseY - 66 * s]], '#2f6b43');
    poly(ctx, [[x - 31 * s, baseY - 48 * s], [x + 31 * s, baseY - 48 * s], [x, baseY - 94 * s]], '#356b43');
    poly(ctx, [[x - 21 * s, baseY - 80 * s], [x + 21 * s, baseY - 80 * s], [x, baseY - 118 * s]], '#3e7d4e');
    if (orn) {
      const cols = alt ? ['#f6c453', '#ffe9a8', '#f6c453', '#ffe9a8', '#f6c453']
        : ['#c6453c', '#8ecae6', '#ef7fa8', '#c6453c', '#8ecae6'];
      const pts = [[-18, -34], [14, -44], [-8, -66], [10, -84], [0, -102]];
      pts.forEach(([dx, dy], i) => circ(ctx, x + dx * s, baseY + dy * s, 5.4 * s, cols[i]));
    }
  };
  pine(72, 140, 0.92, true);
  // snowman
  circ(ctx, 168, 118, 27, '#ffffff');
  circ(ctx, 168, 82, 19, '#ffffff');
  circ(ctx, 161, 78, 2.8, '#2b2118');
  circ(ctx, 175, 78, 2.8, '#2b2118');
  if (alt) flower(ctx, 168, 88, 9, '#ef7fa8', '#f6c453');
  else poly(ctx, [[168, 84], [192, 90], [168, 94]], '#e07a2b');
  fillRR(ctx, 150, 96, 36, 9, 4, '#c6453c');
  fillRR(ctx, 176, 103, 9, 24, 3, '#c6453c');
  circ(ctx, 168, 116, 3.4, '#2b2118');
  circ(ctx, 168, 130, 3.4, '#2b2118');
  line(ctx, 144, 112, 118, 92, '#6b4a2b', 4);
  line(ctx, 192, 112, 216, 96, '#6b4a2b', 4);
  // cottage
  fillRR(ctx, 280 - 42, 76 - 6, 84, 62, 5, '#8a4b2b');
  poly(ctx, [[280 - 52, 76 - 6], [280 + 52, 76 - 6], [280, 76 - 48]], '#5a3d22');
  ell(ctx, 280, 76 - 44, 30, 8, '#ffffff');
  fillRR(ctx, 280 - 12, 76 + 22, 24, 34, 4, '#5a3d22');
  fillRR(ctx, 280 - 34, 76 + 8, 20, 20, 3, alt ? '#ffe9a8' : '#3b3f63');
  fillRR(ctx, 280 + 14, 76 + 8, 20, 20, 3, '#ffe9a8');
  if (alt) circ(ctx, 280 - 24, 76 + 18, 5, '#f6c453');
  line(ctx, 280 - 24, 76 + 8, 280 - 24, 76 + 28, 'rgba(43,33,24,.5)', 2);
  // reindeer
  ell(ctx, 392, 104, 34, 21, '#a9713f');
  circ(ctx, 424, 82, 15, '#a9713f');
  ell(ctx, 436, 88, 10, 7, '#c98d54');
  circ(ctx, 444, 86, 4.4, '#c6453c');
  circ(ctx, 428, 78, 2.8, '#2b2118');
  line(ctx, 418, 70, 406, 44, '#6b4a2b', 4);
  line(ctx, 412, 56, 398, 50, '#6b4a2b', 3.4);
  line(ctx, 430, 68, 430, 42, '#6b4a2b', 4);
  line(ctx, 430, 54, 444, 46, '#6b4a2b', 3.4);
  line(ctx, 368, 120, 364, 146, '#8a5a30', 7);
  line(ctx, 414, 120, 418, 146, '#8a5a30', 7);
  fillRR(ctx, 404, 92, 26, 9, 4, '#c6453c');
  const bells = alt ? 4 : 3;
  for (let i = 0; i < bells; i++) circ(ctx, 408 + i * 7, 104, 3.6, '#f6c453');
  // moon + snowflakes
  moonShape(ctx, 488, 76, 24, false, '#2b3a67');
  const flakes = alt ? 9 : 5;
  const fpos = [[446, 44], [462, 104], [520, 44], [532, 96], [448, 128], [512, 128], [462, 48], [516, 50], [452, 92]];
  for (let i = 0; i < flakes; i++) {
    const [fx, fy] = fpos[i];
    line(ctx, fx - 5, fy, fx + 5, fy, '#ffffff', 2.2);
    line(ctx, fx, fy - 5, fx, fy + 5, '#ffffff', 2.2);
    line(ctx, fx - 3.6, fy - 3.6, fx + 3.6, fy + 3.6, '#ffffff', 1.8);
    line(ctx, fx - 3.6, fy + 3.6, fx + 3.6, fy - 3.6, '#ffffff', 1.8);
  }
  // Row 2
  ctx.beginPath();
  ctx.moveTo(28, 248);
  ctx.quadraticCurveTo(72, 262, 118, 246);
  ctx.strokeStyle = '#8a4b2b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();
  line(ctx, 44, 232, 40, 250, '#8a4b2b', 6);
  line(ctx, 102, 232, 106, 248, '#8a4b2b', 6);
  parcel(ctx, 72 - 32, 198 - 24, 64, 50, '#d9b380', alt ? '#7d4a8c' : '#c6453c');
  lanternPost(ctx, 168, 262, true, alt ? 'rgba(142,202,230,.85)' : 'rgba(255,214,120,.8)');
  if (alt) circ(ctx, 168, 262 - 91, 7, '#8ecae6');
  // penguin
  ell(ctx, 280, 222, 24, 32, '#2b3a4a');
  ell(ctx, 280, 230, 15, 23, '#ffffff');
  circ(ctx, 280, 192, 16, '#2b3a4a');
  ell(ctx, 280, 196, 10, 9, '#ffffff');
  circ(ctx, 274, 192, 2.6, '#2b2118');
  circ(ctx, 286, 192, 2.6, '#2b2118');
  poly(ctx, [[275, 198], [285, 198], [280, 205]], '#e9a13b');
  fillRR(ctx, 262, 206, 36, 9, 4, alt ? '#3e7d4e' : '#c6453c');
  fillRR(ctx, 288, 213, 9, 22, 3, alt ? '#3e7d4e' : '#c6453c');
  ell(ctx, 268, 256, 10, 5, '#e9a13b');
  ell(ctx, 292, 256, 10, 5, '#e9a13b');
  // igloo
  ctx.beginPath();
  ctx.arc(392, 252, 46, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#eef6fc';
  ctx.fill();
  ctx.strokeStyle = 'rgba(73,96,143,.5)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(392, 252, 32, Math.PI, 0);
  ctx.stroke();
  line(ctx, 360, 228, 424, 228, 'rgba(73,96,143,.4)', 2.2);
  fillRR(ctx, 392 - 15, 252 - 34, 30, 34, 12, '#49608f');
  if (alt) heart(ctx, 392, 252 - 18, 9, '#ef7fa8');
  else star(ctx, 392, 252 - 18, 10, '#ffeec2');
  if (!alt) pine(488, 256, 0.72, false);
  else ell(ctx, 488, 252, 36, 9, 'rgba(73,96,143,.16)');
  // Row 3
  pine(72, 372, 0.78, false);
  star(ctx, 72, 372 - 96, 13, alt ? '#ef7fa8' : '#f6c453');
  catSitting(ctx, 168, 368, 0.95, '#e8e2d4', '#49608f', !alt);
  signBoard(ctx, 280, 314, alt ? 'NORTH' : 'SOUTH', '#49608f', '#ffffff');
  const balls = alt ? 5 : 4;
  const bpos = [[362, 344], [392, 334], [422, 344], [377, 322], [407, 322]];
  for (let i = 0; i < balls; i++) {
    circ(ctx, bpos[i][0], bpos[i][1], 15, '#ffffff');
    ring(ctx, bpos[i][0], bpos[i][1], 15, 'rgba(73,96,143,.35)', 2);
  }
  cocoaMug(ctx, 488, 322, alt);
}
