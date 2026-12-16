// Small canvas painting helpers shared by every room in the Night Post Office.
// Each helper draws one kind of object so the scene painters read like stage directions.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function star(ctx, x, y, r, color, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function heart(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.72, y - s * 0.95, x, y - s * 0.3);
  ctx.bezierCurveTo(x + s * 0.72, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s * 0.85);
  ctx.fillStyle = color;
  ctx.fill();
}

export function leaf(ctx, x, y, len, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.55, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.55, len * 0.34, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, 'rgba(0,0,0,.18)', 1.6);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, center) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.42, petal, a);
  }
  circ(ctx, x, y, r * 0.42, center);
}

export function plantInPot(ctx, x, y, scale, potColor, leafColor, blooms) {
  // y is the rim of the pot; leaves and blooms grow upward from it.
  for (let i = -2; i <= 2; i++) {
    leaf(ctx, x, y - 4 * scale, (34 - Math.abs(i) * 5) * scale, -Math.PI / 2 + i * 0.42, leafColor);
  }
  for (const [dx, dy, color] of blooms) {
    flower(ctx, x + dx * scale, y + dy * scale, 8 * scale, color, '#f6c453');
  }
  poly(ctx, [[x - 20 * scale, y], [x + 20 * scale, y], [x + 15 * scale, y + 30 * scale], [x - 15 * scale, y + 30 * scale]], potColor);
  fillRR(ctx, x - 23 * scale, y - 6 * scale, 46 * scale, 10 * scale, 3 * scale, potColor);
  line(ctx, x - 17 * scale, y + 12 * scale, x + 17 * scale, y + 12 * scale, 'rgba(255,255,255,.35)', 3 * scale);
}

export function bookRow(ctx, x, y, widths, colors, height) {
  let cx = x;
  widths.forEach((w, i) => {
    fillRR(ctx, cx, y - height + (i % 3) * 3, w, height - (i % 3) * 3, 2, colors[i % colors.length]);
    line(ctx, cx + 3, y - height + 9 + (i % 3) * 3, cx + w - 3, y - height + 9 + (i % 3) * 3, 'rgba(255,248,234,.55)', 2);
    cx += w + 3;
  });
  return cx;
}

export function parcel(ctx, x, y, w, h, body, ribbon) {
  fillRR(ctx, x, y, w, h, 4, body);
  ctx.fillStyle = ribbon;
  ctx.fillRect(x + w / 2 - 4, y, 8, h);
  ctx.fillRect(x, y + h / 2 - 4, w, 8);
  ell(ctx, x + w / 2 - 9, y - 3, 9, 5, ribbon, -0.5);
  ell(ctx, x + w / 2 + 9, y - 3, 9, 5, ribbon, 0.5);
  fillRR(ctx, x + 6, y + 6, 20, 13, 2, '#fff8ea');
  line(ctx, x + 9, y + 10, x + 23, y + 10, '#9a7b4f', 2);
  line(ctx, x + 9, y + 15, x + 20, y + 15, '#9a7b4f', 2);
}

export function envelope(ctx, x, y, w, h, body, seal) {
  fillRR(ctx, x, y, w, h, 3, body);
  poly(ctx, [[x, y], [x + w, y], [x + w / 2, y + h * 0.58]], 'rgba(0,0,0,.10)');
  line(ctx, x, y, x + w / 2, y + h * 0.58, 'rgba(0,0,0,.22)', 1.6);
  line(ctx, x + w, y, x + w / 2, y + h * 0.58, 'rgba(0,0,0,.22)', 1.6);
  if (seal) circ(ctx, x + w / 2, y + h * 0.56, 6, seal);
}

export function hangingLamp(ctx, x, topY, shadeY, shadeColor, glow) {
  line(ctx, x, topY, x, shadeY, '#3a2c1c', 3);
  if (glow) {
    const g = ctx.createRadialGradient(x, shadeY + 16, 4, x, shadeY + 16, 74);
    g.addColorStop(0, 'rgba(255,214,120,.55)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 74, shadeY - 58, 148, 148);
  }
  poly(ctx, [[x - 26, shadeY + 20], [x + 26, shadeY + 20], [x + 12, shadeY - 8], [x - 12, shadeY - 8]], shadeColor);
  circ(ctx, x, shadeY + 22, 7, '#ffe9a8');
}

export function wallClock(ctx, x, y, r, hourAngle, minuteAngle, rim) {
  circ(ctx, x, y, r, rim);
  circ(ctx, x, y, r - 5, '#fff8ea');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, x + Math.sin(a) * (r - 11), y - Math.cos(a) * (r - 11), i % 3 === 0 ? 2.6 : 1.5, '#8a6a3b');
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#2b2118', 4.5);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.74, y - Math.cos(minuteAngle) * r * 0.74, '#2b2118', 3);
  circ(ctx, x, y, 4, '#c6453c');
}

export function catSitting(ctx, x, y, s, fur, collar, bell) {
  // y is the surface the cat sits on.
  ctx.strokeStyle = fur;
  ctx.lineWidth = 9 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 20 * s, y - 6 * s);
  ctx.quadraticCurveTo(x + 44 * s, y - 4 * s, x + 40 * s, y - 34 * s);
  ctx.stroke();
  ell(ctx, x, y - 26 * s, 24 * s, 27 * s, fur);
  ell(ctx, x, y - 16 * s, 13 * s, 17 * s, 'rgba(255,248,234,.85)');
  circ(ctx, x, y - 62 * s, 19 * s, fur);
  poly(ctx, [[x - 17 * s, y - 72 * s], [x - 13 * s, y - 92 * s], [x - 2 * s, y - 78 * s]], fur);
  poly(ctx, [[x + 17 * s, y - 72 * s], [x + 13 * s, y - 92 * s], [x + 2 * s, y - 78 * s]], fur);
  poly(ctx, [[x - 13 * s, y - 74 * s], [x - 11 * s, y - 85 * s], [x - 5 * s, y - 77 * s]], '#e8a0a0');
  poly(ctx, [[x + 13 * s, y - 74 * s], [x + 11 * s, y - 85 * s], [x + 5 * s, y - 77 * s]], '#e8a0a0');
  circ(ctx, x - 7 * s, y - 64 * s, 2.6 * s, '#2b2118');
  circ(ctx, x + 7 * s, y - 64 * s, 2.6 * s, '#2b2118');
  poly(ctx, [[x - 3 * s, y - 57 * s], [x + 3 * s, y - 57 * s], [x, y - 53 * s]], '#c6453c');
  line(ctx, x - 18 * s, y - 56 * s, x - 30 * s, y - 58 * s, 'rgba(43,33,24,.5)', 1.4 * s);
  line(ctx, x + 18 * s, y - 56 * s, x + 30 * s, y - 58 * s, 'rgba(43,33,24,.5)', 1.4 * s);
  ctx.beginPath();
  ctx.arc(x, y - 47 * s, 14 * s, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = collar;
  ctx.lineWidth = 5 * s;
  ctx.stroke();
  if (bell) circ(ctx, x, y - 34 * s, 5.5 * s, '#f6c453');
  ell(ctx, x - 13 * s, y - 3 * s, 10 * s, 5 * s, fur);
  ell(ctx, x + 13 * s, y - 3 * s, 10 * s, 5 * s, fur);
}

export function bird(ctx, x, y, s, body, wing, flip = 1) {
  ell(ctx, x, y, 17 * s, 13 * s, body, -0.25 * flip);
  circ(ctx, x + 14 * flip * s, y - 10 * s, 9 * s, body);
  poly(ctx, [[x + 21 * flip * s, y - 11 * s], [x + 31 * flip * s, y - 8 * s], [x + 21 * flip * s, y - 5 * s]], '#e9a13b');
  circ(ctx, x + 16 * flip * s, y - 12 * s, 2.2 * s, '#2b2118');
  ell(ctx, x - 2 * flip * s, y - 1 * s, 11 * s, 7 * s, wing, -0.4 * flip);
  poly(ctx, [[x - 15 * flip * s, y - 2 * s], [x - 30 * flip * s, y - 9 * s], [x - 27 * flip * s, y + 5 * s]], wing);
  line(ctx, x - 3 * s, y + 12 * s, x - 3 * s, y + 19 * s, '#8a6a3b', 2 * s);
  line(ctx, x + 5 * s, y + 12 * s, x + 5 * s, y + 19 * s, '#8a6a3b', 2 * s);
}

export function fish(ctx, x, y, s, body, fin, flip = 1) {
  ell(ctx, x, y, 24 * s, 12 * s, body);
  poly(ctx, [[x - 20 * flip * s, y], [x - 38 * flip * s, y - 13 * s], [x - 38 * flip * s, y + 13 * s]], fin);
  ell(ctx, x + 2 * flip * s, y + 2 * s, 10 * s, 6 * s, fin, 0.5 * flip);
  circ(ctx, x + 14 * flip * s, y - 3 * s, 3 * s, '#12303a');
  ctx.beginPath();
  ctx.arc(x + 6 * flip * s, y, 9 * s, -1.1, 1.1, flip < 0);
  ctx.strokeStyle = 'rgba(18,48,58,.35)';
  ctx.lineWidth = 2.4 * s;
  ctx.stroke();
}

export function gear(ctx, x, y, r, teeth, color, holeColor, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.14, -r * 1.18, r * 0.28, r * 0.34);
    ctx.restore();
  }
  circ(ctx, 0, 0, r, color);
  circ(ctx, 0, 0, r * 0.42, holeColor);
  circ(ctx, 0, 0, r * 0.16, color);
  ctx.restore();
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(43,33,24,.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[px - 11, py], [px + 11, py], [px, py + 24]], colors[i % colors.length]);
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, bulbs, offIndex = -1) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(20,24,40,.7)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const palette = ['#ffd166', '#ef8354', '#8ecae6', '#f4a7c3', '#b7e4a8'];
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    line(ctx, px, py, px, py + 7, 'rgba(20,24,40,.7)', 2);
    if (i === offIndex) {
      circ(ctx, px, py + 13, 6, '#5a6274');
    } else {
      const g = ctx.createRadialGradient(px, py + 13, 1, px, py + 13, 17);
      g.addColorStop(0, 'rgba(255,225,150,.75)');
      g.addColorStop(1, 'rgba(255,225,150,0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - 17, py - 4, 34, 34);
      circ(ctx, px, py + 13, 6, palette[i % palette.length]);
    }
  }
}

export function stars(ctx, seed, count, w, h, color = '#ffeec2') {
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = 0; i < count; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 1 + rnd() * 2.2;
    if (rnd() > 0.82) star(ctx, x, y, r * 2.4, color, 4);
    else circ(ctx, x, y, r, color);
  }
}

export function floorBoards(ctx, y, w, h, base, seam) {
  ctx.fillStyle = base;
  ctx.fillRect(0, y, w, h);
  for (let x = -40; x < w + 40; x += 56) {
    line(ctx, x, y + h, x + 26, y, seam, 2);
  }
  line(ctx, 0, y, w, y, 'rgba(0,0,0,.25)', 3);
}
