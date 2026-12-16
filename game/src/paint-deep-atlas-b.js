// Deep-atlas painters, part two: the Firefly Sorting Yard, the Umbrella Post,
// the Beehive Post Office and the Grand Sorting Hall. Each painter draws the
// same scene twice; `alt` flips exactly the fifteen registered shifts and
// nothing else, on the shared 5x3 grid (x 72/168/280/392/488, y 76/198/314).

import {
  rr, fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart,
  leaf, flower, plantInPot, parcel, envelope, hangingLamp, wallClock,
  catSitting, gear, bunting, stars, floorBoards,
} from './draw.js';

function moonShape(ctx, x, y, r, full, sky) {
  circ(ctx, x, y, r, '#ffeec2');
  circ(ctx, x - r * 0.34, y - r * 0.22, r * 0.16, '#e8d29a');
  circ(ctx, x + r * 0.3, y + r * 0.34, r * 0.12, '#e8d29a');
  if (!full) circ(ctx, x + r * 0.52, y - r * 0.3, r * 0.86, sky);
}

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

function signBoard(ctx, x, y, text, board, ink) {
  line(ctx, x, y + 14, x, y + 44, '#5a3d22', 6);
  fillRR(ctx, x - 46, y - 18, 92, 34, 6, board);
  rr(ctx, x - 46, y - 18, 92, 34, 6);
  ctx.strokeStyle = 'rgba(43,33,24,.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  label(ctx, text, x, y - 1, text.length > 3 ? 16 : 20, ink);
}

function bowAt(ctx, x, y, s, color) {
  poly(ctx, [[x, y], [x - 13 * s, y - 8 * s], [x - 13 * s, y + 8 * s]], color);
  poly(ctx, [[x, y], [x + 13 * s, y - 8 * s], [x + 13 * s, y + 8 * s]], color);
  circ(ctx, x, y, 4.4 * s, color);
}

function owlOnPerch(ctx, x, y, s, body, belly, wear) {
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

function frogAt(ctx, x, y, s, body) {
  ell(ctx, x, y, 26 * s, 18 * s, body);
  circ(ctx, x - 13 * s, y - 16 * s, 9 * s, body);
  circ(ctx, x + 13 * s, y - 16 * s, 9 * s, body);
  circ(ctx, x - 13 * s, y - 17 * s, 4.6 * s, '#fff8ea');
  circ(ctx, x + 13 * s, y - 17 * s, 4.6 * s, '#fff8ea');
  circ(ctx, x - 13 * s, y - 17 * s, 2.4 * s, '#2b2118');
  circ(ctx, x + 13 * s, y - 17 * s, 2.4 * s, '#2b2118');
  ctx.beginPath();
  ctx.arc(x, y - 2 * s, 13 * s, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = 'rgba(43,33,24,.6)';
  ctx.lineWidth = 2.6 * s;
  ctx.stroke();
  ell(ctx, x - 26 * s, y + 12 * s, 11 * s, 6 * s, body, 0.4);
  ell(ctx, x + 26 * s, y + 12 * s, 11 * s, 6 * s, body, -0.4);
}

// Chapter 15 — The Firefly Sorting Yard
export function paintFireflyYard(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#101c33'], [0.6, '#1b3350'], [1, '#12291f']]);
  stars(ctx, 1505, 65, 560, 210);
  floorBoards(ctx, 352, 560, 68, '#173d2c', 'rgba(0,0,0,.3)');
  // ambient fireflies (same both sides)
  const amb = [[40, 150], [130, 120], [230, 140], [340, 118], [440, 146], [530, 120], [90, 268], [500, 268]];
  for (const [fx, fy] of amb) {
    const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14);
    g.addColorStop(0, 'rgba(255,238,160,.9)');
    g.addColorStop(1, 'rgba(255,238,160,0)');
    ctx.fillStyle = g;
    ctx.fillRect(fx - 14, fy - 14, 28, 28);
    circ(ctx, fx, fy, 2.6, '#ffefa0');
  }
  // Row 1: firefly jar
  fillRR(ctx, 72 - 26, 76 - 34, 52, 72, 10, 'rgba(190,230,250,.30)');
  rr(ctx, 72 - 26, 76 - 34, 52, 72, 10);
  ctx.strokeStyle = 'rgba(255,248,234,.8)';
  ctx.lineWidth = 3;
  ctx.stroke();
  fillRR(ctx, 72 - 20, 76 - 46, 40, 13, 4, '#c97b1e');
  const jarFlies = alt ? 7 : 5;
  const jpos = [[58, 58], [84, 52], [70, 78], [88, 92], [56, 96], [72, 64], [62, 84]];
  for (let i = 0; i < jarFlies; i++) {
    const [fx, fy] = jpos[i];
    const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 13);
    g.addColorStop(0, 'rgba(255,238,160,.95)');
    g.addColorStop(1, 'rgba(255,238,160,0)');
    ctx.fillStyle = g;
    ctx.fillRect(fx - 13, fy - 13, 26, 26);
    circ(ctx, fx, fy, 3, '#ffefa0');
  }
  lanternPost(ctx, 168, 140, true, 'rgba(255,214,120,.8)');
  if (alt) {
    fillRR(ctx, 168 - 15, 140 - 110, 30, 38, 6, '#bfe6e0');
    circ(ctx, 168, 140 - 91, 7, '#2a9d8f');
  }
  // toadstool
  fillRR(ctx, 280 - 13, 76 + 6, 26, 40, 8, '#f7ead2');
  ctx.beginPath();
  ctx.arc(280, 76 + 10, 42, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#c6453c';
  ctx.fill();
  circ(ctx, 258, 76 - 12, 6, '#fff8ea');
  circ(ctx, 300, 76 - 16, 5, '#fff8ea');
  if (alt) {
    circ(ctx, 280, 76 - 24, 5.4, '#fff8ea');
    circ(ctx, 244, 76 + 2, 4.6, '#fff8ea');
    circ(ctx, 316, 76 + 2, 4.6, '#fff8ea');
  }
  ell(ctx, 392, 108, 48, 13, '#1d4a63');
  ell(ctx, 392, 105, 40, 10, '#2a6b8f');
  frogAt(ctx, 392, 82, 1.0, alt ? '#9b6dd6' : '#5da85f');
  owlOnPerch(ctx, 488, 128, 0.98, '#6b4a8c', '#e3d4f5', alt ? 'bow' : null);
  // Row 2: branch with letter
  ctx.beginPath();
  ctx.moveTo(14, 226);
  ctx.quadraticCurveTo(72, 206, 132, 222);
  ctx.strokeStyle = '#4a3421';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  leaf(ctx, 40, 214, 30, -0.9, '#2f6b43');
  leaf(ctx, 104, 212, 28, -0.4, '#356b43');
  leaf(ctx, 72, 208, 26, -1.4, '#3e7d4e');
  if (alt) envelope(ctx, 72 - 24, 198 - 34, 48, 33, '#fff8ea', '#c6453c');
  moonShape(ctx, 168, 198, 27, alt, '#16283f');
  // firefly emblem
  if (alt) heart(ctx, 280, 198, 26, 'rgba(255,238,160,.95)');
  else star(ctx, 280, 198, 30, 'rgba(255,238,160,.95)');
  const ringPts = [[240, 168], [320, 168], [238, 228], [322, 228], [280, 152], [280, 244]];
  for (const [fx, fy] of ringPts) circ(ctx, fx, fy, 3, '#ffefa0');
  fenceFlags(ctx, 392, 206, alt ? '#e07a2b' : '#3e7d4e');
  catSitting(ctx, 488, 252, 0.95, '#4a4a55', '#e9a13b', !alt);
  // Row 3
  benchWithBook(ctx, 72, 338, !alt);
  plantInPot(ctx, 168, 330, 1.05, '#14555a', '#2f6b43',
    alt
      ? [[-14, -34, '#ef7fa8'], [12, -40, '#f4a7c3'], [0, -24, '#ef7fa8']]
      : [[-14, -34, '#8ecae6'], [12, -40, '#bfe6fa'], [0, -24, '#8ecae6']]);
  signBoard(ctx, 280, 314, alt ? 'DUSK' : 'DAWN', '#1b3350', '#ffeec2');
  // star chart
  fillRR(ctx, 392 - 40, 314 - 36, 80, 64, 5, '#232946');
  rr(ctx, 392 - 40, 314 - 36, 80, 64, 5);
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const chart = [[366, 296], [386, 308], [404, 294], [418, 314], [376, 326], [398, 330]];
  ctx.beginPath();
  chart.forEach(([cx, cy], i) => { if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy); });
  ctx.strokeStyle = 'rgba(255,238,194,.55)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  for (const [cx, cy] of chart) star(ctx, cx, cy, 5, '#ffeec2', 4);
  if (alt) star(ctx, 392, 314 - 2, 10, '#fff3c4', 4);
  // teapot
  ell(ctx, 488, 330, 30, 24, '#14555a');
  circ(ctx, 488, 304, 9, '#0d3d44');
  poly(ctx, [[462, 322], [440, 308], [464, 336]], '#14555a');
  ctx.beginPath();
  ctx.arc(520, 328, 14, -1.2, 1.2);
  ctx.strokeStyle = '#14555a';
  ctx.lineWidth = 7;
  ctx.stroke();
  star(ctx, 488, 330, 9, '#ffeec2');
  if (alt) heart(ctx, 488, 282, 12, 'rgba(255,248,234,.92)');
  else {
    ctx.beginPath();
    ctx.moveTo(480, 296);
    ctx.quadraticCurveTo(472, 282, 481, 270);
    ctx.moveTo(497, 296);
    ctx.quadraticCurveTo(490, 282, 499, 270);
    ctx.strokeStyle = 'rgba(255,248,234,.85)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

// Chapter 16 — The Umbrella Post
export function paintUmbrellaPost(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#5b7a99'], [0.6, '#87a8c4'], [1, '#c9d9e6']]);
  floorBoards(ctx, 354, 560, 66, '#7a8b99', 'rgba(0,0,0,.22)');
  // rain streaks (same both sides)
  ctx.strokeStyle = 'rgba(230,242,252,.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 46; i++) {
    const rx = (i * 67) % 560;
    const ry = (i * 43) % 330;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 15);
  }
  ctx.stroke();
  const umbrella = (x, y, r, canopy, stripes) => {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = canopy;
    ctx.fill();
    if (stripes) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, Math.PI, 0);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = 'rgba(255,248,234,.75)';
      for (let i = -2; i <= 2; i += 2) ctx.fillRect(x + i * r * 0.34 - r * 0.17, y - r, r * 0.34, r);
      ctx.restore();
    }
    for (let i = 0; i <= 4; i++) {
      const a = Math.PI + (i / 4) * Math.PI;
      circ(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 4, canopy);
    }
    line(ctx, x, y - r, x, y + r * 0.9, '#5a3d22', 4.4);
    ctx.beginPath();
    ctx.arc(x + 8, y + r * 0.9, 8, 0, Math.PI);
    ctx.strokeStyle = '#5a3d22';
    ctx.lineWidth = 4.4;
    ctx.stroke();
    circ(ctx, x, y - r - 5, 4.4, '#e9a13b');
  };
  // Row 1
  umbrella(72, 84, 42, alt ? '#2a9d8f' : '#c6453c', false);
  umbrella(168, 84, 40, '#7d4a8c', !alt);
  ell(ctx, 280, 96, 46, 15, '#a8c8e0');
  ell(ctx, 280, 93, 38, 11, '#c4dcf0');
  if (alt) heart(ctx, 280, 76, 14, '#c6453c');
  else star(ctx, 280, 76, 15, '#e9a13b');
  line(ctx, 256, 108, 304, 108, 'rgba(255,255,255,.7)', 3);
  frogAt(ctx, 392, 92, 0.95, '#5da85f');
  if (alt) {
    leaf(ctx, 392 - 30, 58, 62, -0.18, '#3e7d4e');
    line(ctx, 392, 62, 392, 84, '#356b43', 3.4);
  }
  // cloud with drops
  ell(ctx, 488, 62, 44, 21, '#eef4fa');
  circ(ctx, 464, 52, 21, '#eef4fa');
  circ(ctx, 494, 44, 25, '#eef4fa');
  circ(ctx, 518, 54, 18, '#eef4fa');
  const drops = alt ? 7 : 4;
  const dpos = [[458, 96], [480, 104], [502, 96], [522, 106], [466, 102], [492, 108], [514, 102]];
  for (let i = 0; i < drops; i++) {
    ell(ctx, dpos[i][0], dpos[i][1], 4.4, 7, '#7db8dd');
  }
  // Row 2: rainbow
  const bands = ['#c6453c', '#e07a2b', '#f6c453', alt ? '#9b6dd6' : '#3e7d4e', '#4a90d9'];
  bands.forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(72, 252, 52 - i * 9, Math.PI, 0);
    ctx.strokeStyle = color;
    ctx.lineWidth = 8.4;
    ctx.stroke();
  });
  ell(ctx, 24, 252, 22, 12, '#ffffff');
  ell(ctx, 120, 252, 22, 12, '#ffffff');
  // bird with rain hat / bow
  ell(ctx, 168, 206, 26, 19, '#4a90d9', -0.2);
  circ(ctx, 190, 190, 13, '#4a90d9');
  poly(ctx, [[201, 188], [216, 192], [201, 197]], '#e9a13b');
  circ(ctx, 193, 187, 3, '#2b2118');
  ell(ctx, 162, 206, 15, 9, '#2f6ba3', -0.4);
  poly(ctx, [[144, 202], [122, 194], [126, 214]], '#2f6ba3');
  line(ctx, 162, 224, 162, 238, '#8a6a3b', 3);
  line(ctx, 176, 224, 176, 238, '#8a6a3b', 3);
  if (alt) bowAt(ctx, 186, 176, 0.95, '#ef7fa8');
  else {
    ctx.beginPath();
    ctx.arc(190, 182, 16, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#f6c453';
    ctx.fill();
    ell(ctx, 190, 182, 21, 4.4, '#f6c453');
  }
  // postbox
  fillRR(ctx, 280 - 30, 198 - 42, 60, 92, 12, '#c6453c');
  fillRR(ctx, 280 - 20, 198 - 30, 40, 9, 4, '#2b2118');
  fillRR(ctx, 280 - 17, 198 - 8, 34, 34, 5, '#fff8ea');
  label(ctx, alt ? 'B' : 'A', 280, 198 + 10, 24, '#c6453c');
  fillRR(ctx, 280 - 34, 198 + 48, 68, 10, 3, '#8a4b2b');
  lanternPost(ctx, 392, 268, alt, 'rgba(255,214,120,.85)');
  catSitting(ctx, 488, 254, 0.95, '#8a8f98', '#14555a', true);
  if (alt) {
    fillRR(ctx, 488 - 22, 254 - 12, 15, 13, 3, '#f6c453');
    fillRR(ctx, 488 + 7, 254 - 12, 15, 13, 3, '#f6c453');
  }
  // Row 3
  plantInPot(ctx, 72, 330, 1.05, '#49608f', '#3e7d4e',
    alt
      ? [[-14, -34, '#6db3e8'], [12, -40, '#8ecae6'], [0, -24, '#6db3e8']]
      : [[-14, -34, '#ef7fa8'], [12, -40, '#f4a7c3'], [0, -24, '#ef7fa8']]);
  line(ctx, 168, 366, 168, 292, '#5a3d22', 6);
  fillRR(ctx, 168 - 32, 314 - 16, 64, 32, 6, '#fff8ea');
  poly(ctx, alt
    ? [[168 - 20, 314], [168 + 8, 314 - 9], [168 + 8, 314 + 9]]
    : [[168 + 20, 314], [168 - 8, 314 - 9], [168 - 8, 314 + 9]], '#14555a');
  fillRR(ctx, alt ? 168 + 8 : 168 - 22, 314 - 4, 14, 8, 2, '#14555a');
  // window with drops
  fillRR(ctx, 280 - 36, 314 - 40, 72, 80, 6, '#49608f');
  fillRR(ctx, 280 - 29, 314 - 33, 58, 66, 4, '#bfe0f2');
  line(ctx, 280, 314 - 33, 280, 314 + 33, '#49608f', 5);
  line(ctx, 280 - 29, 314, 280 + 29, 314, '#49608f', 5);
  const wdrops = alt ? 6 : 5;
  const wpos = [[262, 292], [296, 300], [266, 326], [298, 334], [280, 288], [280, 340]];
  for (let i = 0; i < wdrops; i++) ell(ctx, wpos[i][0], wpos[i][1], 3.8, 6, '#5b9bc4');
  // umbrella stand
  fillRR(ctx, 392 - 24, 330, 48, 40, 6, '#49608f');
  umbrella(392 - 12, 316, 24, '#e07a2b', false);
  if (!alt) umbrella(392 + 16, 322, 20, '#3e7d4e', false);
  cocoaMug(ctx, 488, 322, alt);
}

// Chapter 17 — The Beehive Post Office
export function paintBeehive(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#8fd0e8'], [0.55, '#cdeef7'], [1, '#fdf3d8']]);
  ell(ctx, 120, 408, 330, 86, '#8fce6e');
  ell(ctx, 480, 414, 300, 76, '#7db35c');
  const bee = (x, y, s, wear) => {
    ell(ctx, x - 6 * s, y - 13 * s, 12 * s, 7 * s, 'rgba(255,255,255,.85)', -0.6);
    ell(ctx, x + 8 * s, y - 13 * s, 12 * s, 7 * s, 'rgba(255,255,255,.85)', 0.6);
    ell(ctx, x, y, 19 * s, 14 * s, '#f6c453');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, 19 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#2b2118';
    ctx.fillRect(x - 8 * s, y - 15 * s, 7 * s, 30 * s);
    ctx.fillRect(x + 4 * s, y - 15 * s, 7 * s, 30 * s);
    ctx.restore();
    circ(ctx, x + 14 * s, y - 3 * s, 2.6 * s, '#2b2118');
    if (wear === 'scarf') {
      fillRR(ctx, x + 8 * s, y + 6 * s, 16 * s, 6 * s, 3 * s, '#c6453c');
      fillRR(ctx, x + 18 * s, y + 10 * s, 6 * s, 13 * s, 2 * s, '#c6453c');
    } else if (wear === 'bow') {
      bowAt(ctx, x + 13 * s, y - 14 * s, 0.8 * s, '#ef7fa8');
    }
  };
  const hive = (x, y, s, stripe) => {
    const rows = ['#f2c14e', stripe, '#f2c14e', stripe, '#f2c14e'];
    rows.forEach((color, i) => {
      const w = (44 - Math.abs(i - 2) * 7) * s;
      fillRR(ctx, x - w, y - 34 * s + i * 17 * s, w * 2, 17 * s, 8 * s, color);
    });
    ell(ctx, x, y + 22 * s, 13 * s, 10 * s, '#6b4a2b');
    circ(ctx, x, y - 44 * s, 7 * s, '#c97b1e');
  };
  // Row 1
  hive(72, 82, 1.05, alt ? '#2a9d8f' : '#e07a2b');
  bee(146, 62, 0.95, null);
  bee(190, 92, 0.85, null);
  if (alt) bee(168, 40, 0.75, null);
  bee(280, 76, 1.15, alt ? 'bow' : 'scarf');
  // sunflower
  line(ctx, 392, 140, 392, 92, '#3e7d4e', 6);
  leaf(ctx, 392, 122, 30, -0.5, '#3e7d4e');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ell(ctx, 392 + Math.cos(a) * 27, 76 + Math.sin(a) * 27, 13, 7,
      alt ? '#ef7fa8' : '#f6c453', a);
  }
  circ(ctx, 392, 76, 19, '#6b4a2b');
  circ(ctx, 386, 70, 2.6, '#4a3421');
  circ(ctx, 398, 74, 2.6, '#4a3421');
  circ(ctx, 392, 84, 2.6, '#4a3421');
  // honey pot
  ell(ctx, 488, 92, 34, 30, '#b5651d');
  ell(ctx, 488, 66, 26, 9, '#8a4b2b');
  ell(ctx, 488, 64, 20, 6, '#f2c14e');
  ctx.beginPath();
  ctx.moveTo(474, 68);
  ctx.quadraticCurveTo(472, 84, 478, 88);
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.stroke();
  fillRR(ctx, 488 - 17, 76 + 6, 34, 30, 5, '#fff8ea');
  label(ctx, alt ? 'B' : 'A', 488, 76 + 22, 22, '#b5651d');
  // Row 2
  appleTree(ctx, 72, 262, 0.95, '#3e7d4e', alt ? 5 : 4);
  catSitting(ctx, 168, 254, 0.95, '#d98e4a', '#7d4a8c', true);
  if (alt) bowAt(ctx, 168 + 15, 254 - 84, 0.95, '#c6453c');
  signBoard(ctx, 280, 198, alt ? 'HONEY' : 'POST', '#fff8ea', '#b5651d');
  sunWithRays(ctx, 392, 198, 24, alt ? 6 : 8, '#f6c453');
  if (alt) butterflyAt(ctx, 488, 198, 1.05, '#9b6dd6');
  else {
    flower(ctx, 464, 222, 12, '#ef7fa8', '#f6c453');
    flower(ctx, 488, 208, 14, '#fff8ea', '#e9a13b');
    flower(ctx, 512, 224, 12, '#9b6dd6', '#ffeec2');
    line(ctx, 488, 222, 488, 248, '#3e7d4e', 4);
  }
  // Row 3
  fillRR(ctx, 72 - 34, 344, 68, 10, 3, '#8a6a3b');
  line(ctx, 72 - 26, 354, 72 - 26, 374, '#5a3d22', 6);
  line(ctx, 72 + 26, 354, 72 + 26, 374, '#5a3d22', 6);
  if (!alt) hive(72, 314, 0.8, '#e07a2b');
  lanternPost(ctx, 168, 368, true, alt ? 'rgba(142,202,230,.85)' : 'rgba(255,214,120,.8)');
  if (alt) circ(ctx, 168, 368 - 91, 7, '#8ecae6');
  plantInPot(ctx, 280, 330, 1.05, '#b5651d', '#3e7d4e',
    [[-14, -34, '#f6c453'], [12, -40, '#ef7fa8'], [0, -24, '#fff8ea']]);
  if (alt) {
    circ(ctx, 266, 344, 4, '#fff8ea');
    circ(ctx, 280, 352, 4, '#fff8ea');
    circ(ctx, 294, 344, 4, '#fff8ea');
  }
  if (alt) {
    heart(ctx, 392, 308, 30, '#ffffff');
    ell(ctx, 366, 330, 26, 13, '#ffffff');
    ell(ctx, 418, 330, 24, 12, '#ffffff');
  } else {
    ell(ctx, 392, 314, 44, 21, '#ffffff');
    circ(ctx, 368, 304, 21, '#ffffff');
    circ(ctx, 396, 296, 25, '#ffffff');
    circ(ctx, 420, 306, 18, '#ffffff');
  }
  // basket parcel
  poly(ctx, [[488 - 42, 330], [488 + 42, 330], [488 + 32, 368], [488 - 32, 368]], '#b5651d');
  line(ctx, 488 - 42, 344, 488 + 42, 344, 'rgba(43,33,24,.3)', 3);
  parcel(ctx, 488 - 32, 314 - 26, 64, 48, '#d9b380', alt ? '#3e7d4e' : '#c6453c');
}

// Chapter 18 — The Grand Sorting Hall
export function paintGrandHall(ctx, alt) {
  vgrad(ctx, 0, 0, 560, 420, [[0, '#3a2c4f'], [0.55, '#5a4468'], [1, '#2b2118']]);
  floorBoards(ctx, 352, 560, 68, '#6b4a2b', 'rgba(0,0,0,.28)');
  // pillars
  for (const px of [18, 542]) {
    fillRR(ctx, px - 13, 30, 26, 330, 5, '#8a7a9c');
    fillRR(ctx, px - 17, 30, 34, 16, 4, '#c9a45c');
    fillRR(ctx, px - 17, 344, 34, 16, 4, '#c9a45c');
  }
  bunting(ctx, 40, 24, 520, 24, 34, ['#c6453c', '#e9a13b', '#2a9d8f', '#7d4a8c'], 8);
  // Row 1
  wallClock(ctx, 72, 82, 32, alt ? 5.2 : 2.6, alt ? 0.4 : 3.4, '#c9a45c');
  // atlas map
  fillRR(ctx, 168 - 42, 76 - 34, 84, 68, 5, '#f7ead2');
  rr(ctx, 168 - 42, 76 - 34, 84, 68, 5);
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 3;
  ctx.stroke();
  ell(ctx, 146, 66, 20, 13, '#7db35c');
  ell(ctx, 192, 88, 17, 11, '#7db35c');
  ell(ctx, 158, 94, 12, 8, '#a8cc8f');
  ctx.beginPath();
  ctx.moveTo(146, 66);
  ctx.quadraticCurveTo(168, 44, 192, 88);
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#c6453c';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.setLineDash([]);
  if (alt) heart(ctx, 168, 76, 12, '#c6453c');
  else star(ctx, 168, 76, 13, '#e9a13b');
  // staircase carpet
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 280 - 44 + i * 6, 118 - i * 20, 88 - i * 12, 20, 3, '#8a7a9c');
    fillRR(ctx, 280 - 18, 118 - i * 20, 36, 20, 2, alt ? '#2a9d8f' : '#c6453c');
  }
  hangingLamp(ctx, 392, 18, 52, alt ? '#7d4a8c' : '#c6453c', true);
  circ(ctx, 392 - 30, 84, 6, '#ffe9a8');
  circ(ctx, 392 + 30, 84, 6, '#ffe9a8');
  line(ctx, 392 - 30, 74, 392 - 30, 84, '#2b2118', 3);
  line(ctx, 392 + 30, 74, 392 + 30, 84, '#2b2118', 3);
  // statue owl
  fillRR(ctx, 488 - 30, 122, 60, 16, 4, '#8a7a9c');
  owlOnPerch(ctx, 488, 122, 1.0, '#9a8fb0', '#cfc4de', alt ? 'bow' : null);
  // Row 2
  fillRR(ctx, 72 - 48, 240, 96, 12, 3, '#5a3d22');
  line(ctx, 72 - 40, 252, 72 - 40, 282, '#5a3d22', 7);
  line(ctx, 72 + 40, 252, 72 + 40, 282, '#5a3d22', 7);
  parcel(ctx, 72 - 34, 198 - 28, 68, 54, '#d9b380', alt ? '#e9a13b' : '#c6453c');
  // pigeonholes
  fillRR(ctx, 168 - 44, 198 - 40, 88, 80, 5, '#6b4a2b');
  const letters = ['A', 'C', 'D', 'E', 'F', 'G'];
  for (let i = 0; i < 6; i++) {
    const cx = 168 - 30 + (i % 3) * 30;
    const cy = 198 - 20 + Math.floor(i / 3) * 40;
    fillRR(ctx, cx - 13, cy - 16, 26, 32, 3, '#4a3421');
    envelope(ctx, cx - 10, cy - 12, 20, 14, '#fff8ea', null);
    label(ctx, i === 0 ? (alt ? 'B' : 'A') : letters[i], cx, cy + 10, 13, '#ffeec2');
  }
  plantInPot(ctx, 280, 238, 1.1, '#7d4a8c', '#3e7d4e',
    alt
      ? [[-14, -34, '#ef7fa8'], [12, -40, '#f4a7c3'], [0, -24, '#ef7fa8']]
      : [[-14, -34, '#8ecae6'], [12, -40, '#bfe6fa'], [0, -24, '#8ecae6']]);
  catSitting(ctx, 392, 254, 0.98, '#d98e4a', '#7d4a8c', !alt);
  // poster
  fillRR(ctx, 488 - 30, 198 - 40, 60, 80, 4, '#fff8ea');
  rr(ctx, 488 - 30, 198 - 40, 60, 80, 4);
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.setLineDash([]);
  if (alt) heart(ctx, 488, 198 - 12, 15, '#c6453c');
  else star(ctx, 488, 198 - 12, 16, '#e9a13b');
  label(ctx, 'POST', 488, 198 + 26, 14, '#5a4468');
  // Row 3: arched window moon
  fillRR(ctx, 72 - 34, 314 - 44, 68, 88, 30, '#232946');
  rr(ctx, 72 - 34, 314 - 44, 68, 88, 30);
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 4;
  ctx.stroke();
  moonShape(ctx, 72, 314 - 8, 22, alt, '#232946');
  star(ctx, 52, 336, 5, '#ffeec2', 4);
  star(ctx, 94, 330, 5, '#ffeec2', 4);
  line(ctx, 72, 314 - 44, 72, 314 + 44, 'rgba(201,164,92,.7)', 3);
  // banner flags on a rail (count shift lives in the bunting above; rail here)
  line(ctx, 168 - 46, 292, 168 + 46, 292, '#c9a45c', 4);
  const flags = alt ? 5 : 4;
  const fcols = ['#c6453c', '#e9a13b', '#2a9d8f', '#7d4a8c', '#ef7fa8'];
  for (let i = 0; i < flags; i++) {
    const fx = 168 - 44 + i * 17;
    poly(ctx, [[fx, 292], [fx + 15, 292], [fx + 7.5, 322]], fcols[i % fcols.length]);
  }
  fillRR(ctx, 168 - 40, 336, 80, 30, 5, '#5a4468');
  label(ctx, 'ATLAS', 168, 352, 15, '#ffeec2');
  gear(ctx, 280, 314, 36, 11, alt ? '#c97b1e' : '#8a8f98', '#5a4468', 0.2);
  gear(ctx, 330, 348, 18, 8, '#c9a45c', '#5a4468', 0.6);
  // desk + ledger
  fillRR(ctx, 392 - 46, 340, 92, 12, 3, '#5a3d22');
  line(ctx, 392 - 38, 352, 392 - 38, 380, '#5a3d22', 7);
  line(ctx, 392 + 38, 352, 392 + 38, 380, '#5a3d22', 7);
  if (!alt) {
    fillRR(ctx, 392 - 24, 314 - 6, 48, 20, 3, '#7d4a8c');
    fillRR(ctx, 392 - 20, 314 - 3, 40, 14, 2, '#fff8ea');
    line(ctx, 392, 314 - 3, 392, 314 + 11, '#c9a45c', 2.4);
    label(ctx, 'LEDGER', 392, 314 - 16, 11, '#ffeec2');
  }
  envelope(ctx, 392 + 18, 322, 34, 23, '#f7ead2', '#c6453c');
  // giant wax seal
  circ(ctx, 488, 314, 34, alt ? '#7d4a8c' : '#c6453c');
  ring(ctx, 488, 314, 27, 'rgba(255,248,234,.55)', 3);
  star(ctx, 488, 314, 15, 'rgba(255,248,234,.9)');
  poly(ctx, [[488 - 12, 342], [488 - 20, 376], [488 - 2, 360]], alt ? '#7d4a8c' : '#c6453c');
  poly(ctx, [[488 + 12, 342], [488 + 20, 376], [488 + 2, 360]], alt ? '#7d4a8c' : '#c6453c');
}
