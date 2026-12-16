// Painters for the journey chapters: the paper harbor and the velvet theatre.
// paint(ctx, alt) draws the same place twice; alt=true applies its hidden shifts,
// each one commented where it is painted so the picture and scenes.js agree.

import {
  fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart, leaf,
  flower, plantInPot, bookRow, parcel, envelope, catSitting, bird, fish,
  bunting, stars, floorBoards,
} from './draw.js';

function paperBoat(ctx, x, y, s, sail, emblem) {
  line(ctx, x, y - 78 * s, x, y, '#5a3d22', 4 * s);
  poly(ctx, [[x, y - 78 * s], [x, y - 6 * s], [x + 46 * s, y - 6 * s]], sail);
  poly(ctx, [[x, y - 64 * s], [x, y - 6 * s], [x - 34 * s, y - 6 * s]], '#f7ead2');
  if (emblem === 'heart') heart(ctx, x + 16 * s, y - 34 * s, 11 * s, '#c6453c');
  else star(ctx, x + 16 * s, y - 36 * s, 12 * s, '#e9a13b');
  poly(ctx, [[x - 52 * s, y], [x + 58 * s, y], [x + 38 * s, y + 24 * s], [x - 34 * s, y + 24 * s]], '#8a5f36');
  line(ctx, x - 48 * s, y + 7 * s, x + 52 * s, y + 7 * s, 'rgba(255,248,234,.4)', 3 * s);
  envelope(ctx, x - 26 * s, y - 22 * s, 34 * s, 24 * s, '#fff8ea', '#14555a');
}

function waveRow(ctx, y, color, offset) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let x = -20 + offset; x < 580; x += 52) {
    ctx.beginPath();
    ctx.arc(x, y, 17, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}

export function paintPaperHarbor(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 270, [[0, '#f2c48d'], [0.6, '#f7dcae'], [1, '#fbeed2']]);
  vgrad(ctx, 0, 262, 560, 158, [[0, '#2a7a80'], [1, '#14555a']]);

  // Morning sun (shift: two rays fewer).
  const rays = alt ? 6 : 8;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + 0.25;
    line(ctx, 88 + Math.cos(a) * 34, 72 + Math.sin(a) * 34,
      88 + Math.cos(a) * 50, 72 + Math.sin(a) * 50, '#e9a13b', 6);
  }
  circ(ctx, 88, 72, 29, '#f6c453');
  circ(ctx, 80, 68, 3.2, '#8a5a1e');
  circ(ctx, 96, 68, 3.2, '#8a5a1e');
  ctx.beginPath();
  ctx.arc(88, 76, 11, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 3.4;
  ctx.stroke();

  // Clouds and the dawn flock (shift: one more bird).
  for (const [cx, cy, s] of [[214, 92, 1], [392, 56, 0.8], [150, 140, 0.7]]) {
    ell(ctx, cx, cy, 42 * s, 17 * s, 'rgba(255,248,234,.9)');
    ell(ctx, cx - 24 * s, cy + 5 * s, 28 * s, 13 * s, 'rgba(255,248,234,.9)');
    ell(ctx, cx + 26 * s, cy + 5 * s, 30 * s, 14 * s, 'rgba(255,248,234,.9)');
  }
  const flock = [[188, 58], [216, 48], [244, 60]];
  if (alt) flock.push([214, 76]);
  for (const [bx, by] of flock) {
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(bx - 9, by, 9, Math.PI * 1.15, Math.PI * 1.95);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(bx + 9, by, 9, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
  }

  // Harbour balloon (shift: stripe turns plum).
  ell(ctx, 340, 86, 30, 36, '#f4a7c3');
  ell(ctx, 340, 86, 13, 36, alt ? '#7d4a8c' : '#c6453c');
  ell(ctx, 322, 86, 7, 30, 'rgba(255,248,234,.55)');
  ell(ctx, 358, 86, 7, 30, 'rgba(255,248,234,.55)');
  line(ctx, 326, 116, 334, 134, '#5a3d22', 2.4);
  line(ctx, 354, 116, 346, 134, '#5a3d22', 2.4);
  fillRR(ctx, 328, 134, 24, 18, 3, '#8a5f36');
  envelope(ctx, 322, 118, 36, 24, '#fff8ea', '#c6453c');

  // Lighthouse (shifts: lamp lights early; door turns red).
  poly(ctx, [[452, 262], [466, 132], [498, 132], [512, 262]], '#f7ead2');
  poly(ctx, [[458, 226], [462, 192], [502, 192], [506, 226]], '#c6453c');
  poly(ctx, [[464, 160], [466, 138], [498, 138], [500, 160]], '#c6453c');
  fillRR(ctx, 462, 104, 40, 30, 5, '#2b2118');
  if (alt) {
    const g = ctx.createRadialGradient(482, 118, 4, 482, 118, 66);
    g.addColorStop(0, 'rgba(255,233,168,.95)');
    g.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = g;
    ctx.fillRect(416, 52, 132, 132);
    circ(ctx, 482, 118, 13, '#ffe9a8');
    poly(ctx, [[470, 112], [372, 78], [372, 128], [470, 126]], 'rgba(255,233,168,.35)');
  } else {
    circ(ctx, 482, 118, 11, '#8a97a5');
  }
  poly(ctx, [[456, 106], [482, 82], [508, 106]], '#8c3b3b');
  fillRR(ctx, 474, 226, 18, 36, 8, alt ? '#c6453c' : '#14555a');
  circ(ctx, 488, 246, 2.6, '#f6c453');
  fillRR(ctx, 476, 168, 13, 18, 5, '#2c4a7c');
  poly(ctx, [[428, 262], [452, 238], [516, 238], [540, 262]], '#7d8a96');
  ell(ctx, 470, 256, 34, 10, '#93a3b0');

  // Sea, boats and the leaping fish (shifts: sail emblem, fish colour).
  waveRow(ctx, 282, 'rgba(190,227,234,.65)', 0);
  waveRow(ctx, 306, 'rgba(190,227,234,.45)', 26);
  paperBoat(ctx, 106, 238, 1, '#fff8ea', alt ? 'heart' : 'star');
  paperBoat(ctx, 300, 258, 0.72, '#f7ead2', 'star');
  fish(ctx, 234, 214, 0.95, alt ? '#e05a4e' : '#6aa8e0', alt ? '#b23a30' : '#3a6ab5', 1);
  for (const [bx, by] of [[206, 238], [224, 246], [248, 240]]) {
    ring(ctx, bx, by, 5, 'rgba(255,248,234,.8)', 2.2);
  }
  // Buoy (shift: stripes turn green).
  poly(ctx, [[342, 232], [374, 232], [366, 196], [350, 196]], alt ? '#3e7d4e' : '#c6453c');
  poly(ctx, [[346, 216], [370, 216], [367, 204], [349, 204]], '#f7ead2');
  circ(ctx, 358, 190, 7, '#f6c453');
  line(ctx, 358, 196, 358, 184, '#5a3d22', 3);
  fish(ctx, 452, 292, 0.7, '#f2b04e', '#c97b1e', -1);
  fish(ctx, 66, 300, 0.62, '#8ecae6', '#3a6ab5', 1);

  // Dock foreground: parcel (shift: ribbon violet), fisher cat (shift: hat
  // yellow), lantern (shift: glow blue).
  floorBoards(ctx, 348, 560, 72, '#8a5f36', 'rgba(43,33,24,.4)');
  for (let x = 30; x < 560; x += 92) ctx.fillRect(x, 348, 10, 72);
  parcel(ctx, 86, 302, 72, 46, '#d9b380', alt ? '#7d4a8c' : '#c6453c');
  parcel(ctx, 34, 318, 48, 30, '#c8a06a', '#14555a');
  catSitting(ctx, 264, 356, 0.88, '#5a6274', '#c6453c', true);
  ell(ctx, 264, 296, 30, 8, alt ? '#f6c453' : '#2a7a80');
  ell(ctx, 264, 290, 17, 12, alt ? '#f2b04e' : '#14555a');
  line(ctx, 282, 330, 336, 282, '#5a3d22', 3.4);
  line(ctx, 336, 282, 336, 314, 'rgba(255,248,234,.8)', 1.8);
  circ(ctx, 336, 318, 4, '#c6453c');
  label(ctx, 'Mackerel, harbour cat', 264, 398, 12, '#e8d9b8', 'center', 'italic');
  line(ctx, 424, 348, 424, 300, '#3a2c1c', 6);
  const glow = ctx.createRadialGradient(424, 322, 4, 424, 322, 52);
  glow.addColorStop(0, alt ? 'rgba(142,202,230,.85)' : 'rgba(255,214,120,.85)');
  glow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(372, 270, 104, 104);
  fillRR(ctx, 408, 302, 32, 40, 6, '#2b2118');
  fillRR(ctx, 413, 307, 22, 30, 4, alt ? '#8ecae6' : '#ffd166');
  poly(ctx, [[404, 304], [424, 288], [444, 304]], '#8c3b3b');
  plantInPot(ctx, 500, 344, 0.8, '#14555a', '#3e7d4e', [[-12, -32, '#f4a7c3'], [14, -38, '#ffd166']]);
  envelope(ctx, 176, 360, 50, 34, '#f7ead2', '#14555a');
  bunting(ctx, 150, 170, 300, 160, 20, ['#f4a7c3', '#ffd166', '#8ecae6', '#b7e4a8'], 7);
}

function curtain(ctx, x, w, flip) {
  vgrad(ctx, x, 0, w, 330, [[0, '#8c2f3e'], [1, '#5e1f2c']]);
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  for (let i = 0; i < 5; i++) ctx.fillRect(x + 8 + i * (w / 5), 0, 9, 330);
  ctx.fillStyle = 'rgba(255,214,150,.14)';
  for (let i = 0; i < 5; i++) ctx.fillRect(x + 20 + i * (w / 5), 0, 6, 330);
  // Swag and tie-back.
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.quadraticCurveTo(x + w * 0.6 * flip, 74, x + w, 30);
  ctx.lineTo(x + w, 0);
  ctx.closePath();
  ctx.fillStyle = '#7a2836';
  ctx.fill();
  ell(ctx, x + w / 2, 252, w * 0.52, 15, '#a83a4a');
  ring(ctx, x + w / 2, 252, 13, '#f6c453', 4);
}

export function paintVelvetTheatre(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#2c2140'], [1, '#1d1730']]);
  // Stage backdrop: painted night sky and hills.
  vgrad(ctx, 104, 44, 352, 286, [[0, '#1d3560'], [1, '#3a5a8c']]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(104, 44, 352, 286);
  ctx.clip();
  stars(ctx, 53, 70, 560, 250);
  poly(ctx, [[104, 330], [190, 262], [280, 308], [368, 258], [456, 330]], '#24402e');
  poly(ctx, [[104, 330], [230, 292], [340, 322], [456, 296], [456, 330]], '#2f5238');
  ctx.restore();
  floorBoards(ctx, 330, 560, 90, '#6e4a28', 'rgba(0,0,0,.35)');
  ell(ctx, 280, 346, 190, 13, 'rgba(246,196,83,.16)');

  curtain(ctx, 0, 104, 1);
  curtain(ctx, 456, 104, -1);
  // Curtain ornaments (shifts: left star gold; right tassel teal).
  star(ctx, 84, 72, 17, alt ? '#f6c453' : '#8ecae6');
  star(ctx, 40, 128, 11, '#f4a7c3');
  star(ctx, 522, 140, 11, '#ffd166');
  line(ctx, 468, 52, 468, 84, alt ? '#2a9a9e' : '#f6c453', 5);
  poly(ctx, [[456, 84], [480, 84], [468, 112]], alt ? '#2a9a9e' : '#e9a13b');
  circ(ctx, 468, 52, 6, '#c6453c');

  // Marquee sign (shifts: one bulb dark; emblem star -> heart).
  fillRR(ctx, 156, 18, 248, 76, 14, '#f7ead2');
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 3;
  ctx.strokeRect(156, 18, 248, 76);
  for (let i = 0; i < 11; i++) {
    const bx = 172 + i * 21.6;
    const dark = alt && i === 2;
    circ(ctx, bx, 28, 5.4, dark ? '#8a97a5' : '#ffd166');
    circ(ctx, bx, 84, 5.4, '#ffd166');
  }
  label(ctx, 'VELVET', 248, 50, 21, '#7a2e35');
  label(ctx, 'THEATRE', 248, 74, 15, '#14555a');
  if (alt) heart(ctx, 356, 56, 15, '#c6453c');
  else star(ctx, 356, 54, 16, '#e9a13b');
  label(ctx, 'tonight', 356, 80, 11.5, '#8a6a3b', 'center', 'italic');

  // Stage moon prop (shift: crescent -> full) on its stand.
  line(ctx, 358, 330, 358, 226, '#5a3d22', 6);
  circ(ctx, 358, 186, 38, '#ffe9a8');
  if (!alt) circ(ctx, 378, 174, 32, '#2c4a7c');
  else { circ(ctx, 346, 176, 5, '#ecd28f'); circ(ctx, 366, 198, 4, '#ecd28f'); }
  circ(ctx, 350, 182, 3.4, '#8a5a1e');
  ctx.beginPath();
  ctx.arc(354, 190, 10, 0.3, Math.PI - 0.6);
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Prop tree (shift: one more apple).
  line(ctx, 234, 330, 234, 252, '#5a3d22', 11);
  circ(ctx, 234, 216, 44, '#2f6b3e');
  circ(ctx, 202, 238, 30, '#35784a');
  circ(ctx, 266, 238, 30, '#35784a');
  const apples = [[212, 202], [250, 196], [232, 228], [262, 230], [204, 240]];
  if (alt) apples.push([238, 172]);
  for (const [ax, ay] of apples) {
    circ(ctx, ax, ay, 7.4, '#c6453c');
    circ(ctx, ax - 2, ay - 2, 2.2, 'rgba(255,248,234,.7)');
  }
  envelope(ctx, 206, 292, 44, 30, '#fff8ea', '#c6453c');

  // Actor bird in costume (shift: costume turns scarlet) on a branch.
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(112, 224);
  ctx.quadraticCurveTo(160, 206, 206, 218);
  ctx.stroke();
  bird(ctx, 150, 188, 1.35, alt ? '#c6453c' : '#2a7a80', alt ? '#8c2f2a' : '#14555a', 1);
  poly(ctx, [[158, 158], [176, 140], [184, 162]], '#f6c453');
  circ(ctx, 178, 138, 5, '#c6453c');
  leaf(ctx, 196, 212, 26, -0.6, '#3e7d4e');
  label(ctx, 'the letter, twice', 280, 318, 13, '#e8d9b8', 'center', 'italic');

  // Spotlight (shift: beam turns violet).
  poly(ctx, [[492, 176], [330, 330], [452, 330]], alt ? 'rgba(160,106,181,.34)' : 'rgba(255,233,168,.34)');
  fillRR(ctx, 468, 182, 30, 36, 7, '#2b2118');
  circ(ctx, 483, 200, 11, alt ? '#c9a0dc' : '#ffe9a8');
  line(ctx, 483, 218, 470, 262, '#2b2118', 5);
  line(ctx, 483, 218, 498, 262, '#2b2118', 5);

  // Audience row: seats, programme (shift: seal green), cat (shift: red
  // bow), popcorn (shift: stripes blue).
  for (const sx of [52, 150, 248, 346, 444]) {
    fillRR(ctx, sx, 352, 72, 52, 12, '#8c2f3e');
    fillRR(ctx, sx + 8, 360, 56, 34, 9, '#a83a4a');
  }
  envelope(ctx, 98, 284, 52, 38, '#fff8ea', alt ? '#3e7d4e' : '#c6453c');
  label(ctx, 'programme', 124, 336, 11.5, '#e8d9b8', 'center', 'italic');
  catSitting(ctx, 270, 356, 0.8, '#e08a3c', '#14555a', true);
  if (alt) {
    ell(ctx, 261, 296, 9, 6, '#c6453c', -0.6);
    ell(ctx, 279, 296, 9, 6, '#e05a4e', 0.6);
    circ(ctx, 270, 297, 4, '#8c2f2a');
  }
  poly(ctx, [[404, 330], [448, 330], [440, 282], [412, 282]], '#f7ead2');
  for (let i = 0; i < 3; i++) {
    poly(ctx, [
      [412 + i * 10, 282], [420 + i * 10, 282],
      [424 + i * 9, 330], [416 + i * 9, 330],
    ], alt ? '#6aa8e0' : '#c6453c');
  }
  for (const [px, py] of [[414, 278], [426, 270], [438, 278], [420, 262], [434, 262]]) {
    circ(ctx, px, py, 8, '#fff3d6');
    circ(ctx, px, py, 3.4, '#e8bc78');
  }
  plantInPot(ctx, 512, 352, 0.72, '#14555a', '#3e7d4e', [[-10, -30, '#f4a7c3'], [12, -36, '#ffd166']]);
  bookRow(ctx, 36, 352, [12, 14], ['#7d4a8c', '#14555a'], 36);
}
