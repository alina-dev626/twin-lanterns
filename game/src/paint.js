// paint.js — shared vector-painting primitives for every Twin Lanterns scene.
// All scenes are drawn in a 640x480 panel space with these helpers so the
// left ("original") and right ("twin") panels differ only where a level's
// difference list says they do.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 480);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function bird(ctx, x, y, s, color, flip = 1) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * s * flip, y);
  ctx.quadraticCurveTo(x - 4 * s * flip, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s * flip, y - 7 * s, x + 11 * s * flip, y);
  ctx.stroke();
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

export function lantern(ctx, x, y, s, body, trim = '#7a2e1d') {
  glow(ctx, x, y, 30 * s, 'rgba(255,190,90,0.35)');
  ellipse(ctx, x, y, 13 * s, 16 * s, body);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1.4 * s;
  for (const dx of [-8, -4, 0, 4, 8]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, (13 - Math.abs(dx)) * s), 16 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - 6 * s, y - 19 * s, 12 * s, 4 * s, trim);
  rect(ctx, x - 6 * s, y + 15 * s, 12 * s, 4 * s, trim);
  line(ctx, x, y + 19 * s, x, y + 30 * s, 2 * s, '#e8b64c');
  circle(ctx, x, y + 33 * s, 3 * s, '#e8b64c');
}

export function tree(ctx, x, y, s, leaf, trunk = '#5a3d26') {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk);
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 42 * s, 21 * s, leaf);
  circle(ctx, x + 24 * s, y - 42 * s, 21 * s, leaf);
  circle(ctx, x, y - 82 * s, 20 * s, leaf);
}

export function pine(ctx, x, y, s, leaf, snow = null) {
  rect(ctx, x - 3 * s, y - 16 * s, 6 * s, 18 * s, '#4a3220');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (30 + i * 26) * s;
    poly(ctx, [[x - w, top + 30 * s], [x + w, top + 30 * s], [x, top]], leaf);
    if (snow) poly(ctx, [[x - w * 0.45, top + 15 * s], [x + w * 0.45, top + 15 * s], [x, top]], snow);
  }
}

export function house(ctx, x, y, w, h, wall, roof, litWindows = 2, seed = 7) {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - h * 0.55]], roof);
  const rng = mulberry32(seed);
  const cols = Math.max(2, Math.floor(w / 26));
  for (let i = 0; i < cols; i++) {
    const wx = x + 10 + i * ((w - 20) / Math.max(1, cols - 1)) - 6;
    const wy = y - h + 14 + rng() * (h - 40);
    rect(ctx, wx, wy, 12, 14, i < litWindows ? '#ffd97a' : '#3c4a63');
    line(ctx, wx + 6, wy, wx + 6, wy + 14, 1.6, 'rgba(0,0,0,0.35)');
  }
  rect(ctx, x + w / 2 - 8, y - 26, 16, 26, '#4a3220');
  circle(ctx, x + w / 2 + 4, y - 13, 2, '#e8b64c');
}

export function person(ctx, x, y, s, coat, hat = null) {
  circle(ctx, x, y - 34 * s, 7 * s, '#f2c79b');
  if (hat) {
    ellipse(ctx, x, y - 39 * s, 11 * s, 3.5 * s, hat);
    rect(ctx, x - 6 * s, y - 47 * s, 12 * s, 8 * s, hat);
  }
  poly(ctx, [[x - 8 * s, y], [x + 8 * s, y], [x + 5 * s, y - 27 * s], [x - 5 * s, y - 27 * s]], coat);
  line(ctx, x - 5 * s, y - 22 * s, x - 13 * s, y - 8 * s, 4 * s, coat);
  line(ctx, x + 5 * s, y - 22 * s, x + 13 * s, y - 8 * s, 4 * s, coat);
}

export function cat(ctx, x, y, s, fur) {
  ellipse(ctx, x, y - 8 * s, 14 * s, 9 * s, fur);
  circle(ctx, x + 13 * s, y - 16 * s, 8 * s, fur);
  poly(ctx, [[x + 7 * s, y - 21 * s], [x + 10 * s, y - 29 * s], [x + 13 * s, y - 21 * s]], fur);
  poly(ctx, [[x + 14 * s, y - 21 * s], [x + 18 * s, y - 29 * s], [x + 20 * s, y - 20 * s]], fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y - 10 * s);
  ctx.quadraticCurveTo(x - 24 * s, y - 22 * s, x - 18 * s, y - 32 * s);
  ctx.stroke();
  circle(ctx, x + 15 * s, y - 17 * s, 1.6 * s, '#222');
}

export function boat(ctx, x, y, s, hull, sail, flip = 1) {
  poly(ctx, [[x - 34 * s, y], [x + 34 * s, y], [x + 24 * s, y + 14 * s], [x - 24 * s, y + 14 * s]], hull);
  line(ctx, x, y, x, y - 52 * s, 3.4 * s, '#5a3d26');
  poly(ctx, [[x + 3 * s * flip, y - 50 * s], [x + 3 * s * flip, y - 6 * s], [x + 30 * s * flip, y - 6 * s]], sail);
  poly(ctx, [[x - 3 * s * flip, y - 44 * s], [x - 3 * s * flip, y - 6 * s], [x - 22 * s * flip, y - 6 * s]], sail);
}

export function flower(ctx, x, y, s, petal, center = '#ffd94d') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 4.4 * s, petal);
  }
  circle(ctx, x, y, 3.4 * s, center);
  line(ctx, x, y + 4 * s, x, y + 16 * s, 2.2 * s, '#3f7d3a');
}

export function scatterStars(ctx, seed, count, maxY = 240, color = 'rgba(255,255,255,0.9)') {
  const rng = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = rng() * 640, y = rng() * maxY, r = 0.8 + rng() * 1.8;
    circle(ctx, x, y, r, color);
  }
}

export function scatterDots(ctx, seed, count, y0, y1, colors, rMax = 3) {
  const rng = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = rng() * 640, y = y0 + rng() * (y1 - y0);
    circle(ctx, x, y, 1 + rng() * rMax, colors[Math.floor(rng() * colors.length)]);
  }
}

export function waves(ctx, seed, y0, rows, color) {
  const rng = mulberry32(seed);
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * 22;
    for (let i = 0; i < 7; i++) {
      const x = rng() * 600 + 10, w = 18 + rng() * 26;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 6, x + w, y);
      ctx.stroke();
    }
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, count, colors, bulbR = 5) {
  ctx.strokeStyle = 'rgba(30,20,40,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const c = colors[i % colors.length];
    glow(ctx, x, y + bulbR + 3, bulbR * 3.4, 'rgba(255,200,110,0.30)');
    circle(ctx, x, y + bulbR + 3, bulbR, c);
  }
}

export function moon(ctx, x, y, r, color = '#f7ead0', shadow = null) {
  glow(ctx, x, y, r * 2.6, 'rgba(247,234,208,0.35)');
  circle(ctx, x, y, r, color);
  if (shadow) circle(ctx, x + r * 0.45, y - r * 0.25, r * 0.85, shadow);
  circle(ctx, x - r * 0.3, y + r * 0.2, r * 0.16, 'rgba(0,0,0,0.08)');
  circle(ctx, x + r * 0.15, y + r * 0.45, r * 0.11, 'rgba(0,0,0,0.08)');
}

export function sun(ctx, x, y, r, color = '#ffcf5c') {
  glow(ctx, x, y, r * 3, 'rgba(255,190,80,0.45)');
  circle(ctx, x, y, r, color);
  circle(ctx, x, y, r * 0.78, '#ffe29a');
}
