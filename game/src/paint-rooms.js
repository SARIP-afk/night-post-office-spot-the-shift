// Painters for the two indoor rooms: the sorting room and the clockmaker's greenhouse.
// paint(ctx, alt) draws the same room twice; alt=true applies that room's hidden shifts.

import {
  rr, fillRR, circ, ring, ell, line, poly, vgrad, label, star, heart, leaf,
  flower, plantInPot, bookRow, parcel, envelope, hangingLamp, wallClock,
  catSitting, bird, gear, bunting, stars, floorBoards,
} from './draw.js';

export function paintSortingRoom(ctx, alt) {
  // Wall, wainscot and floor.
  vgrad(ctx, 0, 0, 560, 330, [[0, '#1d6a6e'], [1, '#155257']]);
  ctx.fillStyle = 'rgba(255,248,234,.06)';
  for (let x = 14; x < 560; x += 44) ctx.fillRect(x, 0, 18, 330);
  ctx.fillStyle = '#0f3f45';
  ctx.fillRect(0, 296, 560, 34);
  line(ctx, 0, 296, 560, 296, '#e9a13b', 3);
  floorBoards(ctx, 330, 560, 90, '#7a5230', 'rgba(43,33,24,.35)');

  // Arched window with the moon (shift: crescent -> full).
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(40, 176);
  ctx.lineTo(40, 84);
  ctx.arc(92, 84, 52, Math.PI, 0);
  ctx.lineTo(144, 176);
  ctx.closePath();
  ctx.clip();
  vgrad(ctx, 40, 30, 104, 146, [[0, '#14264f'], [1, '#2c4a7c']]);
  stars(ctx, 41, 42, 560, 170);
  if (alt) {
    circ(ctx, 92, 84, 21, '#ffe9a8');
    circ(ctx, 85, 78, 4, '#ecd28f');
    circ(ctx, 99, 92, 3, '#ecd28f');
  } else {
    circ(ctx, 92, 84, 20, '#ffe9a8');
    circ(ctx, 104, 78, 17, '#1d3560');
  }
  poly(ctx, [[40, 176], [76, 138], [108, 162], [144, 132], [144, 176]], '#0f2c3f');
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(40, 176);
  ctx.lineTo(40, 84);
  ctx.arc(92, 84, 52, Math.PI, 0);
  ctx.lineTo(144, 176);
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 7;
  ctx.stroke();
  line(ctx, 92, 34, 92, 176, '#5a3d22', 5);
  line(ctx, 42, 118, 142, 118, '#5a3d22', 5);
  fillRR(ctx, 32, 176, 120, 10, 3, '#6e4a28');
  plantInPot(ctx, 62, 150, 0.55, '#c6453c', '#3e7d4e', [[-12, -30, '#f4a7c3'], [12, -36, '#ffd166']]);

  // Poster with the stamp emblem (shift: star -> heart).
  fillRR(ctx, 202, 44, 96, 122, 5, '#f7ead2');
  rr(ctx, 202, 44, 96, 122, 5);
  ctx.strokeStyle = '#c97b1e';
  ctx.lineWidth = 3;
  ctx.stroke();
  label(ctx, 'NIGHT', 250, 64, 19, '#14555a');
  label(ctx, 'POST', 250, 86, 19, '#14555a');
  if (alt) heart(ctx, 250, 116, 15, '#c6453c');
  else star(ctx, 250, 114, 16, '#e9a13b');
  label(ctx, '· est. 1897 ·', 250, 148, 12.5, '#8a6a3b', 'center', 'italic');

  // Wall clock (shift: 9:00 -> 10:10).
  wallClock(ctx, 468, 80, 36, alt ? (10.17 / 12) * Math.PI * 2 : (9 / 12) * Math.PI * 2,
    alt ? (10 / 60) * Math.PI * 2 : 0, '#5a3d22');
  label(ctx, 'last post 11 pm', 410, 136, 13, '#e8d9b8', 'center', 'italic');

  // Hanging lamps (shift: middle shade turns plum).
  hangingLamp(ctx, 168, 0, 26, '#c6453c', true);
  hangingLamp(ctx, 280, 0, 18, alt ? '#7d4a8c' : '#2a7a80', true);
  hangingLamp(ctx, 392, 0, 26, '#c6453c', true);

  // Parcel shelf (shift: big parcel ribbon red -> green).
  fillRR(ctx, 316, 232, 196, 10, 3, '#6e4a28');
  parcel(ctx, 322, 186, 68, 46, '#d9b380', alt ? '#3e7d4e' : '#c6453c');
  parcel(ctx, 402, 196, 52, 36, '#c8a06a', '#14555a');
  parcel(ctx, 462, 202, 44, 30, '#e2c491', '#e9a13b');
  fillRR(ctx, 316, 158, 196, 8, 3, '#6e4a28');
  bookRow(ctx, 326, 158, [14, 11, 16, 12, 14, 11], ['#c6453c', '#14555a', '#e9a13b', '#3e7d4e', '#7d4a8c', '#2a7a80'], 44);
  envelope(ctx, 452, 112, 52, 36, '#fff8ea', '#c6453c');
  circ(ctx, 492, 121, 7, '#8ecae6');
  star(ctx, 492, 121, 4.5, '#fff8ea', 4);

  // Mail slots (shift: one label A -> B).
  fillRR(ctx, 36, 202, 150, 104, 6, '#6e4a28');
  const slotLetters = ['A', 'C', 'E', 'G', 'B', 'D', 'F', 'H', 'J'];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const sx = 46 + col * 48;
      const sy = 212 + row * 32;
      fillRR(ctx, sx, sy, 40, 24, 3, '#4c3319');
      fillRR(ctx, sx + 4, sy + 4, 32, 5, 2, '#2e1f0f');
      const letter = alt && row === 1 && col === 0 ? 'B' : slotLetters[row * 3 + col];
      label(ctx, letter, sx + 20, sy + 17, 12, '#f6c453');
    }
  }

  // Sorting table with letters, ink pot and a teacup.
  fillRR(ctx, 206, 262, 150, 10, 3, '#6e4a28');
  ctx.fillStyle = '#54391f';
  ctx.fillRect(216, 272, 10, 46);
  ctx.fillRect(336, 272, 10, 46);
  envelope(ctx, 220, 232, 62, 42, '#fff8ea', '#14555a');
  envelope(ctx, 252, 222, 62, 42, '#f7ead2', '#c6453c');
  circ(ctx, 332, 252, 9, '#2b2118');
  circ(ctx, 332, 252, 5, '#3a5a8c');
  line(ctx, 336, 246, 352, 226, '#e9a13b', 3);
  poly(ctx, [[352, 226], [358, 216], [346, 220]], '#f4a7c3');
  fillRR(ctx, 214, 246, 22, 14, 3, '#8ecae6');
  ctx.beginPath();
  ctx.arc(239, 253, 6, -1.2, 1.2);
  ctx.strokeStyle = '#8ecae6';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Counter, scale with letters (shift: extra letter), cat (shift: bell gone),
  // plant (shift: blooms pink -> blue).
  fillRR(ctx, 120, 318, 424, 16, 4, '#8a5f36');
  ctx.fillStyle = '#6e4a28';
  ctx.fillRect(128, 334, 408, 58);
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  for (let x = 160; x < 536; x += 62) ctx.fillRect(x, 342, 44, 42);
  line(ctx, 0, 392, 560, 392, 'rgba(0,0,0,.3)', 3);

  line(ctx, 176, 318, 176, 282, '#8a6a3b', 5);
  line(ctx, 146, 282, 206, 282, '#8a6a3b', 4);
  ell(ctx, 146, 292, 22, 6, '#c9a45c');
  ell(ctx, 206, 292, 22, 6, '#c9a45c');
  envelope(ctx, 124, 262, 44, 28, '#fff8ea', '#e9a13b');
  if (alt) envelope(ctx, 130, 248, 44, 28, '#f7ead2', '#c6453c');
  circ(ctx, 206, 282, 8, '#5a3d22');
  label(ctx, 'oz', 206, 282, 9, '#f6c453');

  parcel(ctx, 238, 282, 56, 36, '#d9b380', '#7d4a8c');
  bookRow(ctx, 306, 318, [12, 15, 11], ['#14555a', '#c6453c', '#e9a13b'], 38);

  catSitting(ctx, 402, 318, 0.92, '#e08a3c', '#c6453c', !alt);
  label(ctx, 'Mabel', 402, 404, 13, '#e8d9b8', 'center', 'italic');

  plantInPot(ctx, 508, 306, 0.95, '#14555a', '#3e7d4e', alt
    ? [[-16, -38, '#6aa8e0'], [4, -52, '#8ecae6'], [20, -34, '#6aa8e0']]
    : [[-16, -38, '#f4a7c3'], [4, -52, '#ef7fa8'], [20, -34, '#f4a7c3']]);

  // Rug and a stray letter on the floor.
  ell(ctx, 280, 404, 190, 15, '#8c3b3b');
  ell(ctx, 280, 404, 150, 10, '#a8503f');
  envelope(ctx, 66, 382, 46, 30, '#f7ead2', '#14555a');
}

export function paintGreenhouse(ctx, alt) {
  // Glasshouse backdrop: warm sky through panes.
  vgrad(ctx, 0, 0, 560, 420, [[0, '#bfe3d8'], [0.55, '#e6f0d2'], [1, '#cfe0ae']]);
  ctx.strokeStyle = 'rgba(20,85,90,.4)';
  ctx.lineWidth = 4;
  for (let x = 0; x <= 560; x += 93) line(ctx, x, 0, x - 30, 330, 'rgba(20,85,90,.35)', 4);
  for (let y = 62; y <= 330; y += 67) line(ctx, 0, y, 560, y, 'rgba(20,85,90,.3)', 3.5);
  ctx.beginPath();
  ctx.arc(280, 330, 330, Math.PI, 0);
  ctx.strokeStyle = 'rgba(20,85,90,.55)';
  ctx.lineWidth = 7;
  ctx.stroke();

  // Painted sun in the glass (shift: two rays fewer).
  const rays = alt ? 6 : 8;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + 0.2;
    line(ctx, 68 + Math.cos(a) * 27, 56 + Math.sin(a) * 27,
      68 + Math.cos(a) * 40, 56 + Math.sin(a) * 40, '#e9a13b', 5);
  }
  circ(ctx, 68, 56, 24, '#f6c453');
  circ(ctx, 61, 52, 2.8, '#8a5a1e');
  circ(ctx, 75, 52, 2.8, '#8a5a1e');
  ctx.beginPath();
  ctx.arc(68, 60, 9, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 3;
  ctx.stroke();

  floorBoards(ctx, 336, 560, 84, '#9a7b4f', 'rgba(43,33,24,.3)');
  ell(ctx, 280, 398, 220, 16, 'rgba(62,125,78,.5)');

  // Great gear (shift: brass -> copper) meshing with a smaller one.
  gear(ctx, 116, 146, 42, 10, alt ? '#b56a45' : '#c9a45c', '#e6f0d2', 0.3);
  gear(ctx, 184, 190, 26, 8, '#8a6a3b', '#e6f0d2', 0.9);
  gear(ctx, 58, 220, 19, 8, '#a8843f', '#e6f0d2', 0.1);

  // Tower clock (shift: VI -> VII).
  fillRR(ctx, 238, 40, 84, 118, 8, '#6e4a28');
  poly(ctx, [[232, 44], [280, 14], [328, 44]], '#8c3b3b');
  circ(ctx, 280, 96, 34, '#fff8ea');
  ring(ctx, 280, 96, 34, '#5a3d22', 5);
  label(ctx, 'XII', 280, 74, 13, '#5a3d22');
  label(ctx, alt ? 'VII' : 'VI', 280, 120, 13, '#5a3d22');
  label(ctx, 'III', 304, 97, 12, '#5a3d22');
  label(ctx, 'IX', 256, 97, 12, '#5a3d22');
  line(ctx, 280, 96, 280, 74, '#2b2118', 4);
  line(ctx, 280, 96, 296, 106, '#2b2118', 3.4);
  circ(ctx, 280, 96, 4, '#c6453c');
  // Pendulum (shift: round bob -> star bob).
  line(ctx, 362, 150, 362, 204, '#5a3d22', 4);
  fillRR(ctx, 336, 128, 52, 26, 6, '#8a5f36');
  if (alt) star(ctx, 362, 216, 18, '#e9a13b');
  else { circ(ctx, 362, 216, 15, '#c6453c'); circ(ctx, 357, 211, 4.5, '#ef9a8c'); }
  ring(ctx, 362, 216, 20, 'rgba(90,61,34,.35)', 2);

  // Bird on a branch (shift: teal -> scarlet) and its nest.
  ctx.strokeStyle = '#6e4a28';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(368, 168);
  ctx.quadraticCurveTo(440, 140, 520, 156);
  ctx.stroke();
  leaf(ctx, 396, 154, 30, -0.7, '#3e7d4e');
  leaf(ctx, 478, 148, 28, -2.4, '#4c8a5a');
  leaf(ctx, 508, 154, 24, -0.4, '#3e7d4e');
  bird(ctx, 432, 128, 1.05, alt ? '#c6453c' : '#2a7a80', alt ? '#8c2f2a' : '#14555a', 1);
  ell(ctx, 492, 146, 24, 10, '#a8843f');
  ell(ctx, 492, 142, 18, 7, '#c9a45c');
  ell(ctx, 486, 138, 7, 9, '#bfe3ea');
  ell(ctx, 499, 138, 7, 9, '#f4d7e0');

  // Ferns and the butterfly (shift: butterfly arrives).
  for (let i = -3; i <= 3; i++) {
    leaf(ctx, 252, 262, 62 - Math.abs(i) * 7, -Math.PI / 2 + i * 0.34, i % 2 ? '#3e7d4e' : '#4c8a5a');
  }
  plantInPot(ctx, 252, 268, 0.8, '#8c3b3b', '#3e7d4e', []);
  if (alt) {
    ell(ctx, 240, 180, 13, 8, '#7d4a8c', -0.6);
    ell(ctx, 264, 180, 13, 8, '#a06ab5', 0.6);
    ell(ctx, 243, 192, 9, 6, '#a06ab5', 0.5);
    ell(ctx, 261, 192, 9, 6, '#7d4a8c', -0.5);
    ell(ctx, 252, 186, 3.4, 10, '#2b2118');
    line(ctx, 250, 178, 242, 166, '#2b2118', 2);
    line(ctx, 254, 178, 262, 166, '#2b2118', 2);
  }

  // Tea table: teapot (shift: steam heart), cups, cake stand.
  fillRR(ctx, 128, 322, 150, 10, 4, '#6e4a28');
  ctx.fillStyle = '#54391f';
  ctx.fillRect(140, 332, 9, 52);
  ctx.fillRect(258, 332, 9, 52);
  ell(ctx, 182, 300, 30, 22, '#c6453c');
  poly(ctx, [[152, 296], [128, 282], [150, 308]], '#c6453c');
  ctx.beginPath();
  ctx.arc(214, 298, 13, -1.25, 1.25);
  ctx.strokeStyle = '#c6453c';
  ctx.lineWidth = 6;
  ctx.stroke();
  circ(ctx, 182, 276, 7, '#8c2f2a');
  ell(ctx, 182, 306, 16, 9, 'rgba(255,248,234,.35)');
  if (alt) {
    heart(ctx, 182, 252, 13, 'rgba(198,69,60,.55)');
  } else {
    ctx.strokeStyle = 'rgba(90,110,120,.6)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(170, 266);
    ctx.bezierCurveTo(160, 250, 180, 242, 170, 226);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(194, 266);
    ctx.bezierCurveTo(204, 250, 184, 242, 194, 226);
    ctx.stroke();
  }
  fillRR(ctx, 226, 306, 24, 15, 4, '#8ecae6');
  fillRR(ctx, 138, 308, 22, 13, 4, '#f4a7c3');
  line(ctx, 246, 322, 246, 300, '#8a6a3b', 4);
  ell(ctx, 246, 298, 20, 5, '#c9a45c');
  poly(ctx, [[234, 298], [258, 298], [246, 282]], '#f7ead2');
  circ(ctx, 246, 280, 5, '#c6453c');

  // Monstera (shift: plain -> variegated leaf).
  plantInPot(ctx, 74, 344, 1.05, '#14555a', '#2f6b3e', []);
  leaf(ctx, 74, 330, 74, -2.25, '#2f6b3e');
  leaf(ctx, 74, 330, 82, -1.85, alt ? '#7db35c' : '#35784a');
  if (alt) {
    leaf(ctx, 74, 330, 56, -1.85, '#e9f2c8');
    leaf(ctx, 74, 330, 34, -1.85, '#7db35c');
  }
  leaf(ctx, 74, 330, 70, -1.25, '#2f6b3e');
  leaf(ctx, 74, 330, 58, -0.75, '#35784a');

  // Shelf of small clocks (shift: one shows midnight).
  fillRR(ctx, 420, 248, 124, 9, 3, '#6e4a28');
  wallClock(ctx, 446, 222, 21, (4 / 12) * Math.PI * 2, (20 / 60) * Math.PI * 2, '#14555a');
  wallClock(ctx, 498, 216, 25, alt ? 0 : (7 / 12) * Math.PI * 2, alt ? 0 : (35 / 60) * Math.PI * 2, '#8c3b3b');
  bookRow(ctx, 424, 336, [13, 11, 15, 12], ['#7d4a8c', '#c6453c', '#14555a', '#e9a13b'], 42);
  fillRR(ctx, 414, 336, 96, 8, 3, '#6e4a28');

  // Big flowerpot (shift: plain -> polka dots).
  plantInPot(ctx, 472, 352, 1.15, '#c96f3b', '#3e7d4e',
    [[-22, -46, '#ef7fa8'], [0, -62, '#ffd166'], [24, -44, '#f4a7c3']]);
  if (alt) {
    for (const [dx, dy] of [[-14, 14], [2, 22], [16, 12], [-4, 8], [12, 26]]) {
      circ(ctx, 472 + dx, 352 + dy, 4.6, '#fff8ea');
    }
  }
  plantInPot(ctx, 356, 360, 0.9, '#7d4a8c', '#4c8a5a', [[-12, -36, '#8ecae6'], [14, -42, '#bfe3ea']]);
  catSitting(ctx, 322, 392, 0.62, '#5a6274', '#e9a13b', true);
  bunting(ctx, 60, 300, 210, 288, 20, ['#f4a7c3', '#ffd166', '#8ecae6', '#b7e4a8'], 6);
  // Hanging baskets and a watering can fill the glasshouse corners.
  for (const hx of [150, 420]) {
    line(ctx, hx, 0, hx, 34, '#5a3d22', 3);
    ell(ctx, hx, 44, 26, 13, '#8c3b3b');
    for (let i = -2; i <= 2; i++) leaf(ctx, hx, 38, 30, Math.PI / 2 + i * 0.45, '#3e7d4e');
    flower(ctx, hx - 14, 34, 7, '#f4a7c3', '#ffd166');
    flower(ctx, hx + 13, 32, 7, '#ffd166', '#c6453c');
  }
  ell(ctx, 520, 386, 22, 16, '#2a7a80');
  poly(ctx, [[502, 380], [480, 364], [475, 373], [498, 390]], '#2a7a80');
  circ(ctx, 478, 367, 7, '#14555a');
  fillRR(ctx, 510, 366, 20, 8, 4, '#14555a');
  plantInPot(ctx, 36, 286, 0.7, '#e9a13b', '#4c8a5a', [[-10, -30, '#ef7fa8'], [12, -36, '#f4a7c3']]);
}
