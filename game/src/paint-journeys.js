// Painters for the two journey rooms: the observatory garden and the undersea train.
// paint(ctx, alt) draws the same scene twice; alt=true applies that scene's hidden shifts.

import {
  fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart, leaf,
  flower, plantInPot, bookRow, envelope, wallClock, catSitting, fish,
  stringLights, stars, floorBoards,
} from './draw.js';

export function paintObservatoryGarden(ctx, alt) {
  // Dusk sky, stars and the skyline.
  vgrad(ctx, 0, 0, 560, 330, [[0, '#1c2a52'], [0.55, '#4a4a7c'], [1, '#c96f5a']]);
  stars(ctx, 97, 90, 560, 210);
  circ(ctx, 508, 52, 20, '#ffe9a8');
  circ(ctx, 518, 46, 16, '#27335e');
  ctx.fillStyle = '#232c4a';
  const towers = [[0, 210, 54, 120], [58, 238, 40, 92], [104, 196, 48, 134], [158, 246, 38, 84],
    [352, 228, 44, 102], [402, 202, 52, 128], [520, 222, 40, 108]];
  for (const [x, y, w, h] of towers) ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#ffd166';
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (const [x, y, w, h] of towers) {
    for (let wy = y + 12; wy < y + h - 10; wy += 18) {
      for (let wx = x + 8; wx < x + w - 8; wx += 15) {
        if (rnd() > 0.45) ctx.fillRect(wx, wy, 7, 9);
      }
    }
  }
  floorBoards(ctx, 330, 560, 90, '#4c3a52', 'rgba(0,0,0,.35)');
  ell(ctx, 280, 402, 240, 15, 'rgba(20,16,40,.45)');

  // Hot-air balloon (shift: stripe red -> teal).
  ell(ctx, 92, 82, 34, 40, '#e9a13b');
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(92, 82, 34, 40, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = alt ? '#2a7a80' : '#c6453c';
  ctx.fillRect(78, 40, 28, 84);
  ctx.fillStyle = 'rgba(255,248,234,.8)';
  ctx.fillRect(88, 40, 8, 84);
  ctx.restore();
  line(ctx, 76, 116, 84, 138, '#3a2c1c', 2.4);
  line(ctx, 108, 116, 100, 138, '#3a2c1c', 2.4);
  fillRR(ctx, 80, 138, 24, 17, 3, '#8a5f36');
  circ(ctx, 92, 134, 6, '#f4a7c3');

  // String lights (shift: one bulb dark).
  stringLights(ctx, 150, 34, 414, 30, 52, 9, alt ? 4 : -1);
  stringLights(ctx, 24, 150, 210, 128, 34, 7, -1);

  // Observatory dome (shift: window lights up).
  ctx.fillStyle = '#5a4a72';
  ctx.fillRect(438, 176, 104, 154);
  ctx.beginPath();
  ctx.arc(490, 178, 56, Math.PI, 0);
  ctx.fillStyle = '#7d6a9c';
  ctx.fill();
  ctx.fillStyle = '#3a2f52';
  ctx.fillRect(478, 108, 26, 74);
  line(ctx, 491, 108, 528, 66, '#c9a45c', 10);
  circ(ctx, 530, 64, 8, '#e9a13b');
  fillRR(ctx, 466, 116, 32, 30, 5, alt ? '#ffd166' : '#2c3556');
  line(ctx, 482, 116, 482, 146, '#3a2f52', 3);
  line(ctx, 466, 131, 498, 131, '#3a2f52', 3);
  fillRR(ctx, 468, 262, 44, 68, 18, '#3a2f52');
  circ(ctx, 502, 298, 4, '#f6c453');

  // Owl on its perch (shift: scarf -> bow).
  line(ctx, 420, 258, 486, 250, '#5a3d22', 7);
  ell(ctx, 452, 216, 21, 27, '#8a6a4f');
  ell(ctx, 452, 226, 13, 17, '#e8d9b8');
  circ(ctx, 452, 192, 17, '#9a7b5a');
  poly(ctx, [[438, 182], [434, 166], [448, 176]], '#8a6a4f');
  poly(ctx, [[466, 182], [470, 166], [456, 176]], '#8a6a4f');
  circ(ctx, 445, 192, 7.5, '#fff8ea');
  circ(ctx, 459, 192, 7.5, '#fff8ea');
  circ(ctx, 445, 193, 3.4, '#2b2118');
  circ(ctx, 459, 193, 3.4, '#2b2118');
  poly(ctx, [[448, 199], [456, 199], [452, 205]], '#e9a13b');
  if (alt) {
    poly(ctx, [[452, 210], [436, 200], [436, 220]], '#c6453c');
    poly(ctx, [[452, 210], [468, 200], [468, 220]], '#c6453c');
    circ(ctx, 452, 210, 5, '#8c2f2a');
  } else {
    ctx.beginPath();
    ctx.arc(452, 206, 15, 0.3, Math.PI - 0.3);
    ctx.strokeStyle = '#c6453c';
    ctx.lineWidth = 8;
    ctx.stroke();
    fillRR(ctx, 460, 214, 10, 24, 4, '#c6453c');
    line(ctx, 460, 232, 470, 232, '#f6c453', 3);
  }
  ell(ctx, 434, 218, 8, 16, '#75573e', 0.35);
  ell(ctx, 470, 218, 8, 16, '#75573e', -0.35);

  // Telescope (shift: band brass -> gold) on its tripod.
  line(ctx, 332, 272, 300, 340, '#5a3d22', 6);
  line(ctx, 332, 272, 366, 340, '#5a3d22', 6);
  line(ctx, 332, 272, 332, 342, '#5a3d22', 6);
  ctx.save();
  ctx.translate(332, 252);
  ctx.rotate(-0.62);
  fillRR(ctx, -14, -58, 28, 104, 9, '#14555a');
  fillRR(ctx, -16, -58, 32, 16, 6, alt ? '#f6c453' : '#8a6a3b');
  fillRR(ctx, -16, 22, 32, 13, 5, alt ? '#f6c453' : '#8a6a3b');
  circ(ctx, 0, -52, 10, '#bfe3ea');
  fillRR(ctx, -7, 44, 14, 18, 4, '#8a6a3b');
  ctx.restore();
  circ(ctx, 332, 272, 9, '#c9a45c');

  // Star-chart board (shift: an extra star joins the constellation).
  fillRR(ctx, 84, 252, 128, 92, 6, '#2c3556');
  fillRR(ctx, 84, 252, 128, 92, 6, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 5;
  ctx.strokeRect(86, 254, 124, 88);
  const constellation = [[104, 322], [122, 296], [142, 306], [158, 278], [182, 286], [196, 266]];
  ctx.beginPath();
  constellation.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.strokeStyle = 'rgba(142,202,230,.75)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (const [x, y] of constellation) star(ctx, x, y, 6, '#ffe9a8', 4);
  if (alt) star(ctx, 116, 280, 7.5, '#ffd166', 4);
  label(ctx, 'THE POSTMAN', 148, 264, 11.5, '#e8d9b8');
  line(ctx, 104, 344, 92, 378, '#5a3d22', 5);
  line(ctx, 192, 344, 204, 378, '#5a3d22', 5);

  // Planter (shift: blooms pink -> violet), watering can (shift: a flower sprouts).
  fillRR(ctx, 36, 356, 112, 34, 6, '#6e4a28');
  for (let i = 0; i < 6; i++) leaf(ctx, 52 + i * 16, 356, 34, -Math.PI / 2 + (i - 2.5) * 0.3, '#3e7d4e');
  const bloom = alt ? '#9a6ac8' : '#ef7fa8';
  flower(ctx, 58, 332, 11, bloom, '#ffd166');
  flower(ctx, 92, 322, 12, bloom, '#ffd166');
  flower(ctx, 124, 334, 11, bloom, '#ffd166');
  label(ctx, 'moonflowers', 92, 374, 12, '#e8d9b8', 'center', 'italic');

  ell(ctx, 212, 372, 26, 19, '#2a7a80');
  poly(ctx, [[190, 364], [162, 344], [156, 354], [186, 378]], '#2a7a80');
  circ(ctx, 158, 348, 8, '#14555a');
  ctx.beginPath();
  ctx.arc(236, 368, 14, -1.3, 1.3);
  ctx.strokeStyle = '#2a7a80';
  ctx.lineWidth = 6;
  ctx.stroke();
  fillRR(ctx, 200, 348, 24, 9, 4, '#14555a');
  if (alt) {
    line(ctx, 212, 350, 212, 330, '#3e7d4e', 3.4);
    leaf(ctx, 212, 342, 16, -2.6, '#4c8a5a');
    flower(ctx, 212, 324, 10, '#ffd166', '#c6453c');
  }

  // Bench (shift: the book vanishes), cat asleep, lantern.
  fillRR(ctx, 376, 330, 118, 10, 4, '#6e4a28');
  fillRR(ctx, 376, 306, 118, 9, 4, '#7a5230');
  ctx.fillStyle = '#54391f';
  ctx.fillRect(386, 340, 9, 34);
  ctx.fillRect(476, 340, 9, 34);
  ctx.fillRect(386, 315, 8, 17);
  ctx.fillRect(476, 315, 8, 17);
  if (!alt) {
    fillRR(ctx, 410, 316, 44, 14, 3, '#c6453c');
    fillRR(ctx, 414, 312, 38, 6, 2, '#fff8ea');
    star(ctx, 432, 323, 6, '#f6c453', 4);
  }
  ell(ctx, 468, 322, 20, 9, '#e08a3c');
  circ(ctx, 486, 318, 8, '#e08a3c');
  poly(ctx, [[480, 312], [482, 304], [488, 310]], '#e08a3c');
  line(ctx, 482, 319, 489, 319, '#2b2118', 2);
  fillRR(ctx, 258, 352, 26, 34, 5, '#3a2f52');
  fillRR(ctx, 263, 358, 16, 20, 3, '#ffd166');
  line(ctx, 264, 352, 271, 340, '#3a2f52', 3);
  line(ctx, 278, 352, 271, 340, '#3a2f52', 3);
  const glow = ctx.createRadialGradient(271, 369, 2, 271, 369, 52);
  glow.addColorStop(0, 'rgba(255,209,102,.5)');
  glow.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(219, 317, 104, 104);
  plantInPot(ctx, 316, 372, 0.8, '#8c3b3b', '#3e7d4e', [[-12, -34, '#f4a7c3'], [14, -40, '#ffd166']]);
}

export function paintAbyssLine(ctx, alt) {
  // Carriage walls and ceiling.
  vgrad(ctx, 0, 0, 560, 420, [[0, '#7a4a3a'], [0.3, '#96604a'], [1, '#6e4234']]);
  ctx.fillStyle = 'rgba(255,226,180,.10)';
  for (let x = 8; x < 560; x += 52) ctx.fillRect(x, 0, 24, 420);
  floorBoards(ctx, 362, 560, 58, '#4c3319', 'rgba(0,0,0,.4)');
  ell(ctx, 280, 402, 230, 14, '#5a2f3a');
  ell(ctx, 280, 402, 180, 10, '#6e3a48');

  // Line sign (shift: arrow flips).
  fillRR(ctx, 196, 16, 168, 44, 10, '#14555a');
  ctx.strokeStyle = '#f6c453';
  ctx.lineWidth = 3;
  ctx.strokeRect(200, 20, 160, 36);
  label(ctx, 'ABYSS LINE', 280, 38, 18, '#fff8ea');
  const ax = alt ? 222 : 338;
  const dir = alt ? -1 : 1;
  line(ctx, ax - 12 * dir, 38, ax + 10 * dir, 38, '#ffd166', 5);
  poly(ctx, [[ax + 10 * dir, 29], [ax + 22 * dir, 38], [ax + 10 * dir, 47]], '#ffd166');

  // Route map (shift: marked stop moves).
  fillRR(ctx, 222, 72, 116, 42, 6, '#f7ead2');
  const stops = [238, 262, 286, 310, 326];
  line(ctx, 236, 96, 328, 96, '#14555a', 4);
  stops.forEach((x, i) => {
    const marked = alt ? i === 3 : i === 1;
    circ(ctx, x, 96, marked ? 8 : 5, marked ? '#c6453c' : '#fff8ea');
    ring(ctx, x, 96, marked ? 8 : 5, '#14555a', 2.4);
  });
  label(ctx, 'Kelp · Reef · Trench', 280, 82, 11, '#5a3d22');

  // Left porthole: fish (shift: turns coral-red), bubbles (shift: extra bubbles).
  const porthole = (cx, cy, r) => {
    circ(ctx, cx, cy, r + 9, '#8a6a3b');
    circ(ctx, cx, cy, r + 3, '#c9a45c');
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    vgrad(ctx, cx - r, cy - r, r * 2, r * 2, [[0, '#1d6a8c'], [1, '#0d3d5c']]);
  };
  porthole(108, 128, 62);
  for (let i = 0; i < 5; i++) leaf(ctx, 62 + i * 22, 196, 52, -Math.PI / 2 + (i - 2) * 0.3, '#2a7a6e');
  fish(ctx, 108, 116, 1.15, alt ? '#e4572e' : '#f6c453', alt ? '#c6453c' : '#e9a13b', 1);
  fish(ctx, 84, 156, 0.7, '#8ecae6', '#5a9ec4', -1);
  fish(ctx, 140, 88, 0.55, '#f4a7c3', '#ef7fa8', 1);
  const bubbleAt = [[158, 92], [166, 72], [152, 56]];
  for (const [x, y] of bubbleAt) ring(ctx, x, y, 5, 'rgba(220,245,255,.85)', 2);
  if (alt) {
    for (const [x, y, r] of [[140, 86, 7], [132, 60, 5], [152, 50, 6], [144, 34, 4]]) {
      ring(ctx, x, y, r, 'rgba(220,245,255,.9)', 2.2);
      circ(ctx, x - r * 0.3, y - r * 0.3, 1.6, 'rgba(255,255,255,.9)');
    }
  }
  ctx.restore();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(ctx, 108 + Math.cos(a) * 66, 128 + Math.sin(a) * 66, 3.4, '#5a3d22');
  }

  // Right porthole: octopus (shift: holds a ticket), coral (shift: turns purple).
  porthole(452, 128, 62);
  for (let i = 0; i < 5; i++) leaf(ctx, 406 + i * 22, 196, 48, -Math.PI / 2 + (i - 2) * 0.3, '#2a7a6e');
  ell(ctx, 458, 104, 26, 24, '#c86ab5');
  circ(ctx, 449, 102, 4.4, '#2b2118');
  circ(ctx, 467, 102, 4.4, '#2b2118');
  ctx.beginPath();
  ctx.arc(458, 110, 8, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = '#7d3a6e';
  ctx.lineWidth = 3;
  ctx.stroke();
  circ(ctx, 438, 112, 5, 'rgba(244,167,195,.8)');
  circ(ctx, 478, 112, 5, 'rgba(244,167,195,.8)');
  ctx.strokeStyle = '#c86ab5';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const [dx, bend] of [[-20, -14], [-7, -6], [7, 6], [20, 16]]) {
    ctx.beginPath();
    ctx.moveTo(458 + dx, 124);
    ctx.quadraticCurveTo(458 + dx + bend, 146, 458 + dx - bend * 0.4, 158);
    ctx.stroke();
  }
  if (alt) {
    ctx.save();
    ctx.translate(492, 140);
    ctx.rotate(0.35);
    fillRR(ctx, -20, -12, 40, 24, 3, '#fff8ea');
    label(ctx, 'ADMIT', 0, -3, 9, '#c6453c');
    label(ctx, 'ONE', 0, 6, 9, '#c6453c');
    ctx.restore();
  }
  fish(ctx, 420, 162, 0.6, '#ffd166', '#e9a13b', 1);
  // Coral reef at the porthole's lower right (shift: orange -> purple).
  ctx.strokeStyle = alt ? '#9a6ac8' : '#ef8354';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  for (const [x, h, bend] of [[478, 30, -7], [496, 40, 3], [512, 26, 9]]) {
    ctx.beginPath();
    ctx.moveTo(x, 196);
    ctx.quadraticCurveTo(x + bend, 196 - h * 0.6, x + bend * 1.6, 196 - h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + bend * 0.6, 196 - h * 0.5);
    ctx.lineTo(x + bend * 0.6 - 11, 196 - h * 0.72);
    ctx.stroke();
  }
  circ(ctx, 500, 152, 5, alt ? '#c9a8e8' : '#f4a261');
  ctx.restore();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(ctx, 452 + Math.cos(a) * 66, 128 + Math.sin(a) * 66, 3.4, '#5a3d22');
  }

  // Hanging straps (shift: one turns orange).
  line(ctx, 196, 66, 364, 66, '#5a3d22', 5);
  [216, 262, 308, 354].forEach((x, i) => {
    line(ctx, x, 66, x, 118, '#3a2c1c', 4);
    ring(ctx, x, 134, 16, alt && i === 3 ? '#e4572e' : '#2a7a80', 7);
  });
  wallClock(ctx, 280, 176, 24, (6 / 12) * Math.PI * 2, (5 / 60) * Math.PI * 2, '#5a3d22');

  // Seats (shift: cushion stripes vanish), suitcase (shift: sticker becomes a shell).
  const seat = (x, striped) => {
    fillRR(ctx, x, 262, 104, 74, 12, '#8c3b3b');
    fillRR(ctx, x + 8, 270, 88, 44, 9, '#a8503f');
    if (striped) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x + 8, 270, 88, 44, 9);
      ctx.clip();
      ctx.fillStyle = 'rgba(246,196,83,.75)';
      for (let sx = x + 16; sx < x + 96; sx += 18) ctx.fillRect(sx, 270, 7, 44);
      ctx.restore();
    }
    fillRR(ctx, x - 4, 322, 112, 20, 8, '#7a3232');
    ctx.fillStyle = '#4c3319';
    ctx.fillRect(x + 8, 342, 10, 22);
    ctx.fillRect(x + 86, 342, 10, 22);
  };
  seat(130, !alt);
  seat(322, true);
  catSitting(ctx, 374, 322, 0.66, '#3a3f4a', '#f6c453', true);
  envelope(ctx, 262, 296, 46, 30, '#fff8ea', '#14555a');

  fillRR(ctx, 52, 306, 92, 58, 9, '#14555a');
  line(ctx, 52, 326, 144, 326, '#0d3d44', 5);
  fillRR(ctx, 84, 292, 28, 16, 7, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 5;
  ctx.strokeRect(86, 294, 24, 14);
  circ(ctx, 98, 344, 17, '#f7ead2');
  if (alt) {
    ctx.beginPath();
    ctx.arc(98, 350, 13, Math.PI, 0);
    ctx.fillStyle = '#f4a7c3';
    ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, 98, 350, 98 + i * 6, 338, '#c86a8c', 2.2);
  } else {
    star(ctx, 98, 344, 11, '#e9a13b');
  }
  fillRR(ctx, 58, 314, 22, 14, 3, '#ffd166');
  label(ctx, 'Nº 7', 69, 321, 9.5, '#5a3d22');

  // Conductor robot (shift: bow tie red -> green).
  fillRR(ctx, 440, 330, 56, 52, 10, '#5a7a8c');
  fillRR(ctx, 448, 338, 40, 26, 5, '#bfe3ea');
  heart(ctx, 468, 351, 8, '#c6453c');
  circ(ctx, 468, 296, 27, '#8aa8b8');
  fillRR(ctx, 442, 272, 52, 14, 6, '#14555a');
  fillRR(ctx, 452, 254, 32, 20, 5, '#14555a');
  circ(ctx, 468, 250, 5, '#f6c453');
  circ(ctx, 458, 296, 5.5, '#12303a');
  circ(ctx, 478, 296, 5.5, '#12303a');
  circ(ctx, 460, 294, 2, '#fff');
  circ(ctx, 480, 294, 2, '#fff');
  ctx.beginPath();
  ctx.arc(468, 304, 9, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = '#12303a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ell(ctx, 446, 304, 6, 4, 'rgba(244,167,195,.85)');
  ell(ctx, 490, 304, 6, 4, 'rgba(244,167,195,.85)');
  const bow = alt ? '#3e7d4e' : '#c6453c';
  poly(ctx, [[468, 322], [448, 312], [448, 332]], bow);
  poly(ctx, [[468, 322], [488, 312], [488, 332]], bow);
  circ(ctx, 468, 322, 6, bow);
  line(ctx, 442, 344, 420, 368, '#5a7a8c', 10);
  line(ctx, 494, 344, 514, 362, '#5a7a8c', 10);
  circ(ctx, 418, 370, 8, '#8aa8b8');
  circ(ctx, 516, 364, 8, '#8aa8b8');
  bookRow(ctx, 196, 238, [12, 15, 11, 14], ['#14555a', '#e9a13b', '#c6453c', '#3e7d4e'], 36);
  fillRR(ctx, 190, 238, 76, 7, 3, '#6e4a28');
}
