// Painters for the street chapters: the lantern market and the moon bakery.
// paint(ctx, alt) draws the same place twice; alt=true applies its hidden shifts,
// each one commented where it is painted so the picture and scenes.js agree.

import {
  fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart, leaf,
  flower, plantInPot, bookRow, parcel, envelope, hangingLamp, wallClock,
  catSitting, bird, bunting, stringLights, stars, floorBoards,
} from './draw.js';

function paperLantern(ctx, x, y, r, body, rib) {
  line(ctx, x, y - r - 26, x, y - r + 4, 'rgba(20,24,40,.75)', 2.4);
  const g = ctx.createRadialGradient(x, y, 4, x, y, r * 1.9);
  g.addColorStop(0, 'rgba(255,214,120,.5)');
  g.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 1.9, y - r * 1.9, r * 3.8, r * 3.8);
  ell(ctx, x, y, r, r * 0.86, body);
  for (const t of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * Math.cos(t * 1.35)) + 2, r * 0.86, 0, 0, Math.PI * 2);
    ctx.strokeStyle = rib;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  fillRR(ctx, x - 9, y - r * 0.86 - 5, 18, 8, 2, '#5a3d22');
  fillRR(ctx, x - 9, y + r * 0.86 - 3, 18, 8, 2, '#5a3d22');
  line(ctx, x, y + r * 0.86 + 5, x, y + r * 0.86 + 22, '#c6453c', 3);
  circ(ctx, x, y + r * 0.86 + 25, 4, '#e9a13b');
}

function stall(ctx, x, y, w, awning, stripe) {
  // y is the counter top; posts and a striped awning rise above it.
  ctx.fillStyle = '#54391f';
  ctx.fillRect(x + 6, y - 108, 8, 108);
  ctx.fillRect(x + w - 14, y - 108, 8, 108);
  for (let i = 0; i < 6; i++) {
    poly(ctx, [
      [x - 8 + (i * (w + 16)) / 6, y - 104],
      [x - 8 + ((i + 1) * (w + 16)) / 6, y - 104],
      [x - 14 + ((i + 1) * (w + 28)) / 6, y - 138],
      [x - 14 + (i * (w + 28)) / 6, y - 138],
    ], i % 2 ? stripe : awning);
  }
  for (let i = 0; i < 6; i++) {
    circ(ctx, x - 2 + (i * (w + 4)) / 5, y - 103, 7, i % 2 ? awning : stripe);
  }
  fillRR(ctx, x - 6, y, w + 12, 12, 3, '#8a5f36');
  ctx.fillStyle = '#6e4a28';
  ctx.fillRect(x, y + 12, w, 52);
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  for (let px = x + 12; px < x + w - 30; px += 46) ctx.fillRect(px, y + 20, 34, 36);
}

function sweetJar(ctx, x, y, candy) {
  fillRR(ctx, x - 20, y - 44, 40, 44, 8, 'rgba(190,227,234,.55)');
  for (let i = 0; i < 9; i++) {
    circ(ctx, x - 11 + (i % 3) * 11, y - 9 - Math.floor(i / 3) * 11, 5.4, candy[i % candy.length]);
  }
  fillRR(ctx, x - 22, y - 52, 44, 10, 4, '#c6453c');
  circ(ctx, x, y - 56, 5, '#e9a13b');
}

function fruitPile(ctx, x, y, extra) {
  ell(ctx, x, y + 8, 44, 12, '#8a5f36');
  const apples = [[-26, -2], [-9, -6], [9, -6], [26, -2], [-17, -16], [0, -19], [17, -16]];
  if (extra) apples.push([0, -32]);
  for (const [dx, dy] of apples) {
    circ(ctx, x + dx, y + dy, 10, '#c6453c');
    circ(ctx, x + dx - 3, y + dy - 3, 3, 'rgba(255,248,234,.65)');
    line(ctx, x + dx, y + dy - 9, x + dx + 2, y + dy - 15, '#5a3d22', 2.2);
    leaf(ctx, x + dx + 2, y + dy - 14, 11, -0.5, '#3e7d4e');
  }
}

function breadBasket(ctx, x, y, extra) {
  const loaves = [[-26, -8], [0, -12], [26, -8]];
  if (extra) loaves.push([-13, -24], [14, -24]);
  for (const [dx, dy] of loaves) {
    ell(ctx, x + dx, y + dy, 19, 11, '#d9a45c');
    ell(ctx, x + dx, y + dy - 3, 15, 7, '#e8bc78');
    line(ctx, x + dx - 8, y + dy - 6, x + dx - 3, y + dy - 1, '#b57e3a', 2.4);
    line(ctx, x + dx + 1, y + dy - 7, x + dx + 6, y + dy - 2, '#b57e3a', 2.4);
  }
  poly(ctx, [[x - 46, y], [x + 46, y], [x + 36, y + 26], [x - 36, y + 26]], '#a8843f');
  for (let i = -3; i <= 3; i++) line(ctx, x + i * 12, y + 2, x + i * 10, y + 24, 'rgba(90,61,34,.5)', 2.4);
  line(ctx, x - 42, y + 13, x + 42, y + 13, 'rgba(90,61,34,.5)', 2.4);
}

export function paintLanternMarket(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#1b2450'], [0.55, '#2c3568'], [1, '#3a2c50']]);
  stars(ctx, 77, 90, 560, 190);
  circ(ctx, 516, 38, 15, '#ffe9a8');
  circ(ctx, 525, 33, 12, '#232c5c');
  // Rooftops behind the stalls.
  poly(ctx, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#252a52');
  poly(ctx, [[400, 210], [400, 142], [478, 108], [560, 146], [560, 210]], '#252a52');
  for (const [wx, wy] of [[42, 168], [92, 182], [442, 162], [508, 178]]) {
    fillRR(ctx, wx, wy, 18, 24, 3, '#f6c453');
    line(ctx, wx + 9, wy, wx + 9, wy + 24, '#8a5a1e', 2);
  }
  floorBoards(ctx, 356, 560, 64, '#4c3a5e', 'rgba(0,0,0,.35)');
  ell(ctx, 280, 402, 230, 15, 'rgba(233,161,59,.18)');

  stringLights(ctx, 8, 118, 552, 108, 30, 13, -1);
  bunting(ctx, 150, 128, 410, 122, 24, ['#f4a7c3', '#ffd166', '#8ecae6', '#b7e4a8'], 8);

  // Big lanterns (shifts: left turns teal; a crane lands on the right one).
  paperLantern(ctx, 84, 78, 34, alt ? '#2a9a9e' : '#e05a4e', 'rgba(90,20,20,.35)');
  paperLantern(ctx, 468, 82, 32, '#f2b04e', 'rgba(138,90,30,.4)');
  if (alt) {
    poly(ctx, [[452, 44], [478, 34], [470, 50]], '#fff8ea');
    poly(ctx, [[470, 50], [492, 42], [474, 58]], '#f7ead2');
    poly(ctx, [[470, 50], [458, 64], [478, 60]], '#efe0bd');
    circ(ctx, 480, 40, 4, '#fff8ea');
    poly(ctx, [[484, 40], [494, 43], [484, 46]], '#e9a13b');
  }
  paperLantern(ctx, 176, 96, 20, '#f4a7c3', 'rgba(150,60,90,.35)');
  paperLantern(ctx, 384, 94, 20, '#8ecae6', 'rgba(40,90,130,.35)');

  // Market sign (shift: star -> heart).
  fillRR(ctx, 214, 22, 132, 64, 10, '#f7ead2');
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 3;
  ctx.strokeRect(214, 22, 132, 64);
  label(ctx, 'LANTERN', 280, 42, 17, '#7a2e35');
  if (alt) heart(ctx, 280, 66, 11, '#c6453c');
  else star(ctx, 280, 64, 12, '#e9a13b');
  label(ctx, 'MARKET', 238, 66, 12, '#14555a');
  label(ctx, 'post', 324, 66, 12, '#14555a', 'center', 'italic');

  // Three stalls (shift: left awning turns violet).
  stall(ctx, 28, 238, 136, alt ? '#7d4a8c' : '#c6453c', '#f7ead2');
  stall(ctx, 196, 246, 168, '#14555a', '#f7ead2');
  stall(ctx, 396, 238, 136, '#e9a13b', '#f7ead2');

  // Left stall: sweet jars (shift: candies turn blue) and fruit.
  sweetJar(ctx, 72, 238, ['#ef7fa8', '#ffd166', '#b7e4a8']);
  sweetJar(ctx, 118, 238, ['#8ecae6', '#f4a7c3', '#ffd166']);
  label(ctx, 'sweets', 96, 222, 12, '#f7ead2', 'center', 'italic');
  // Centre stall: the big sweet jar, crates and the cat (shift: green bow).
  sweetJar(ctx, 214, 246, alt ? ['#6aa8e0', '#8ecae6', '#3a6ab5'] : ['#ef7fa8', '#c6453c', '#ffd166']);
  fillRR(ctx, 300, 214, 62, 32, 4, '#8a5f36');
  line(ctx, 300, 230, 362, 230, 'rgba(0,0,0,.3)', 3);
  catSitting(ctx, 338, 214, 0.66, '#e08a3c', '#14555a', true);
  if (alt) {
    ell(ctx, 330, 150, 9, 6, '#3e7d4e', -0.6);
    ell(ctx, 346, 150, 9, 6, '#4c8a5a', 0.6);
    circ(ctx, 338, 151, 4, '#2f6b3e');
  }
  envelope(ctx, 252, 214, 40, 28, '#fff8ea', '#c6453c');
  // Right stall: gift parcels (shift: ribbon turns gold).
  parcel(ctx, 440, 196, 64, 42, '#d9b380', alt ? '#f6c453' : '#c6453c');
  parcel(ctx, 408, 210, 44, 28, '#c8a06a', '#14555a');
  bookRow(ctx, 512, 238, [11, 13], ['#7d4a8c', '#c6453c'], 36);

  // Foreground counters: fruit (shift: extra apple), bread (shift: extra
  // loaves), plant (shift: blooms orange), clock (shift: midnight).
  fruitPile(ctx, 112, 292, alt);
  breadBasket(ctx, 240, 304, alt);
  plantInPot(ctx, 368, 306, 0.95, '#14555a', '#3e7d4e', alt
    ? [[-16, -38, '#ef8354'], [4, -52, '#f2a65a'], [20, -34, '#ef8354']]
    : [[-16, -38, '#f4a7c3'], [4, -52, '#ef7fa8'], [20, -34, '#f4a7c3']]);
  wallClock(ctx, 488, 310, 26, alt ? 0 : (9 / 12) * Math.PI * 2,
    alt ? 0 : (25 / 60) * Math.PI * 2, '#5a3d22');
  envelope(ctx, 36, 356, 48, 32, '#f7ead2', '#14555a');
  parcel(ctx, 452, 356, 58, 36, '#d9b380', '#7d4a8c');
  bird(ctx, 168, 344, 0.8, '#2a7a80', '#14555a', 1);
  label(ctx, 'stamps · sweets · moons', 280, 386, 13, '#e8d9b8', 'center', 'italic');
}

function tieredCake(ctx, x, y, extraCherry) {
  ell(ctx, x, y + 6, 52, 10, '#c9a45c');
  line(ctx, x, y + 8, x, y + 26, '#8a6a3b', 5);
  ell(ctx, x, y + 28, 26, 6, '#c9a45c');
  fillRR(ctx, x - 42, y - 30, 84, 32, 6, '#f4a7c3');
  fillRR(ctx, x - 42, y - 30, 84, 10, 5, '#fff8ea');
  fillRR(ctx, x - 30, y - 58, 60, 30, 6, '#f7ead2');
  fillRR(ctx, x - 30, y - 58, 60, 9, 5, '#ef7fa8');
  fillRR(ctx, x - 18, y - 82, 36, 26, 6, '#8ecae6');
  fillRR(ctx, x - 18, y - 82, 36, 8, 4, '#fff8ea');
  for (const dx of [-30, -10, 10, 30]) circ(ctx, x + dx, y - 14, 5, '#c6453c');
  for (const dx of [-18, 0, 18]) circ(ctx, x + dx, y - 43, 4.6, '#7d4a8c');
  if (extraCherry) {
    circ(ctx, x, y - 92, 7, '#c6453c');
    line(ctx, x, y - 98, x + 6, y - 108, '#3e7d4e', 2.4);
    leaf(ctx, x + 6, y - 108, 12, -0.4, '#3e7d4e');
  }
}

function croissant(ctx, x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ell(ctx, 0, 0, 17 * s, 9 * s, '#d9a45c');
  ell(ctx, -13 * s, 3 * s, 9 * s, 6 * s, '#c98f45', 0.6);
  ell(ctx, 13 * s, 3 * s, 9 * s, 6 * s, '#c98f45', -0.6);
  line(ctx, -6 * s, -7 * s, -4 * s, 5 * s, '#b57e3a', 2.2 * s);
  line(ctx, 5 * s, -7 * s, 3 * s, 5 * s, '#b57e3a', 2.2 * s);
  ctx.restore();
}

export function paintMoonBakery(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 330, [[0, '#8c4a3b'], [1, '#6e382c']]);
  ctx.fillStyle = 'rgba(255,248,234,.07)';
  for (let x = 16; x < 560; x += 46) ctx.fillRect(x, 0, 20, 330);
  floorBoards(ctx, 336, 560, 84, '#7a5230', 'rgba(43,33,24,.35)');
  ell(ctx, 280, 402, 210, 15, 'rgba(198,69,60,.45)');

  // Arched window (shift: crescent -> full moon).
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(38, 168);
  ctx.lineTo(38, 82);
  ctx.arc(86, 82, 48, Math.PI, 0);
  ctx.lineTo(134, 168);
  ctx.closePath();
  ctx.clip();
  vgrad(ctx, 38, 30, 96, 138, [[0, '#14264f'], [1, '#2c4a7c']]);
  stars(ctx, 31, 36, 300, 150);
  circ(ctx, 86, 78, 19, '#ffe9a8');
  if (!alt) circ(ctx, 97, 72, 16, '#1d3560');
  else { circ(ctx, 80, 72, 3.6, '#ecd28f'); circ(ctx, 93, 86, 2.8, '#ecd28f'); }
  poly(ctx, [[38, 168], [72, 134], [104, 154], [134, 128], [134, 168]], '#0f2c3f');
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(38, 168);
  ctx.lineTo(38, 82);
  ctx.arc(86, 82, 48, Math.PI, 0);
  ctx.lineTo(134, 168);
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 7;
  ctx.stroke();
  line(ctx, 86, 36, 86, 168, '#5a3d22', 5);
  fillRR(ctx, 30, 168, 112, 10, 3, '#6e4a28');
  plantInPot(ctx, 58, 146, 0.5, '#c6453c', '#3e7d4e', [[-10, -26, '#ffd166'], [12, -32, '#f4a7c3']]);

  // Menu board (shift: its cake gains a cherry).
  fillRR(ctx, 152, 26, 108, 88, 7, '#2b2118');
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 3;
  ctx.strokeRect(152, 26, 108, 88);
  label(ctx, 'MENU', 206, 44, 15, '#f6c453');
  fillRR(ctx, 186, 74, 40, 16, 4, '#f4a7c3');
  fillRR(ctx, 192, 60, 28, 15, 4, '#f7ead2');
  if (alt) circ(ctx, 206, 54, 5.4, '#c6453c');
  label(ctx, 'moon buns 3', 206, 102, 11.5, '#e8d9b8', 'center', 'italic');

  wallClock(ctx, 332, 74, 32, alt ? (11 / 12) * Math.PI * 2 : (5 / 12) * Math.PI * 2,
    alt ? (55 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2, '#5a3d22');
  hangingLamp(ctx, 282, 0, 22, '#c6453c', true);
  hangingLamp(ctx, 404, 0, 18, '#2a7a80', true);

  // Top shelf jars (shift: one turns violet).
  fillRR(ctx, 410, 118, 128, 9, 3, '#6e4a28');
  sweetJar(ctx, 432, 118, ['#ffd166', '#ef7fa8', '#b7e4a8']);
  fillRR(ctx, 452, 76, 32, 42, 7, alt ? 'rgba(160,106,181,.75)' : 'rgba(142,202,230,.6)');
  fillRR(ctx, 450, 68, 36, 10, 4, '#5a3d22');
  circ(ctx, 468, 96, 9, alt ? '#7d4a8c' : '#6aa8e0');
  sweetJar(ctx, 510, 118, ['#c6453c', '#ffd166', '#8ecae6']);

  // Counter with the tall cake (shift: cherry arrives) and croissants
  // (shift: one more in the basket).
  fillRR(ctx, 24, 246, 512, 14, 4, '#8a5f36');
  ctx.fillStyle = '#6e4a28';
  ctx.fillRect(32, 260, 496, 66);
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  for (let x = 56; x < 500; x += 72) ctx.fillRect(x, 270, 52, 44);
  tieredCake(ctx, 98, 218, alt);
  croissant(ctx, 196, 222, 1, -0.15);
  croissant(ctx, 232, 214, 1.05, 0.1);
  croissant(ctx, 262, 226, 0.95, -0.3);
  if (alt) croissant(ctx, 224, 198, 0.9, 0.35);
  poly(ctx, [[178, 234], [276, 234], [262, 248], [192, 248]], '#a8843f');
  label(ctx, 'croissants', 227, 262, 11.5, '#e8d9b8', 'center', 'italic');

  // Oven (shift: flame turns blue).
  fillRR(ctx, 306, 140, 92, 106, 10, '#4c3319');
  fillRR(ctx, 318, 158, 68, 58, 8, '#2b2118');
  const flame = alt ? '#6aa8e0' : '#ef8354';
  const flameCore = alt ? '#bfe3ea' : '#ffd166';
  for (const dx of [-18, 0, 18]) {
    poly(ctx, [[352 + dx - 9, 208], [352 + dx, 176 - Math.abs(dx)], [352 + dx + 9, 208]], flame);
    poly(ctx, [[352 + dx - 4.5, 208], [352 + dx, 190], [352 + dx + 4.5, 208]], flameCore);
  }
  ell(ctx, 352, 204, 20, 8, '#d9a45c');
  for (const dx of [-24, 0, 24]) circ(ctx, 352 + dx, 150, 6, '#c9a45c');
  fillRR(ctx, 318, 224, 68, 8, 3, '#c9a45c');
  label(ctx, 'oven', 352, 262, 11.5, '#e8d9b8', 'center', 'italic');

  // Baker cat (shift: chef hat -> bow).
  catSitting(ctx, 480, 246, 0.92, '#f0e2cc', '#c6453c', true);
  if (alt) {
    ell(ctx, 470, 160, 10, 6.5, '#c6453c', -0.6);
    ell(ctx, 490, 160, 10, 6.5, '#e05a4e', 0.6);
    circ(ctx, 480, 161, 4.4, '#8c2f2a');
  } else {
    fillRR(ctx, 462, 158, 36, 14, 4, '#fff8ea');
    circ(ctx, 468, 156, 11, '#fff8ea');
    circ(ctx, 482, 150, 13, '#fff8ea');
    circ(ctx, 494, 157, 10, '#fff8ea');
  }
  label(ctx, 'Pudding, head baker', 480, 338, 12, '#e8d9b8', 'center', 'italic');

  // Foreground table: teapot (shift: turns teal), cupcake (shift: frosting
  // pink), plant (shift: blooms blue), plus letters for the morning post.
  fillRR(ctx, 64, 338, 432, 10, 3, '#6e4a28');
  ell(ctx, 120, 316, 30, 22, alt ? '#2a7a80' : '#c6453c');
  poly(ctx, [[90, 312], [66, 298], [88, 324]], alt ? '#2a7a80' : '#c6453c');
  ctx.beginPath();
  ctx.arc(152, 314, 13, -1.25, 1.25);
  ctx.strokeStyle = alt ? '#2a7a80' : '#c6453c';
  ctx.lineWidth = 6;
  ctx.stroke();
  circ(ctx, 120, 292, 7, '#5a3d22');
  ctx.strokeStyle = 'rgba(255,248,234,.65)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(112, 284);
  ctx.bezierCurveTo(104, 268, 120, 262, 112, 248);
  ctx.stroke();
  poly(ctx, [[240, 338], [276, 338], [268, 306], [248, 306]], '#8ecae6');
  for (let i = -1; i <= 1; i++) line(ctx, 258 + i * 9, 310, 258 + i * 7, 334, 'rgba(20,85,90,.45)', 2.4);
  circ(ctx, 258, 300, 17, alt ? '#ef7fa8' : '#f7ead2');
  circ(ctx, 258, 286, 12, alt ? '#f4a7c3' : '#fff8ea');
  circ(ctx, 258, 274, 6, '#c6453c');
  plantInPot(ctx, 412, 330, 0.95, '#8c3b3b', '#3e7d4e', alt
    ? [[-16, -38, '#6aa8e0'], [4, -52, '#8ecae6'], [20, -34, '#6aa8e0']]
    : [[-16, -38, '#ffd166'], [4, -52, '#f6c453'], [20, -34, '#ffd166']]);
  envelope(ctx, 316, 308, 52, 36, '#fff8ea', '#14555a');
  bookRow(ctx, 176, 338, [12, 14, 11], ['#14555a', '#c6453c', '#e9a13b'], 38);
  bunting(ctx, 150, 128, 300, 120, 18, ['#f4a7c3', '#ffd166', '#8ecae6'], 6);
}
