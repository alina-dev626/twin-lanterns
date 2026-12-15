// scenes.js — the six hand-painted Twin Lanterns scenes.
// paint(ctx, diffs): diffs is the Set of difference ids active in this panel
// (empty for the original, the level's full list for the twin). Every visual
// change between the panels is gated on exactly one difference id, so the
// pictures can never drift apart anywhere the level does not declare.

import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, glow, cloud,
  bird, star, lantern, tree, pine, house, person, cat, boat, flower,
  scatterStars, scatterDots, waves, stringLights, moon, sun, mulberry32,
} from './paint.js';

function paintHarborDawn(ctx, d) {
  skyGradient(ctx, [[0, '#2e4a7a'], [0.45, '#e88ca0'], [0.72, '#ffc98a'], [1, '#ffe3b3']]);
  scatterStars(ctx, 11, 40, 110, 'rgba(255,255,255,0.55)');
  sun(ctx, 150, 108, 34, d.has('sun-color') ? '#ff8fb2' : '#ffcf5c');
  cloud(ctx, 330, 70, 1.1, 'rgba(255,220,210,0.9)');
  cloud(ctx, 520, 120, 0.8, 'rgba(255,205,195,0.85)');
  cloud(ctx, 90, 180, 0.7, 'rgba(255,225,205,0.8)');
  bird(ctx, 250, 90, 1, '#33415e'); bird(ctx, 285, 112, 0.8, '#33415e');
  bird(ctx, 390, 60, 0.9, '#33415e');
  if (d.has('bird-extra')) bird(ctx, 440, 140, 1, '#33415e');
  // distant headland + sea
  poly(ctx, [[0, 300], [170, 262], [330, 300], [640, 292], [640, 330], [0, 330]], '#5d6f96');
  rect(ctx, 0, 318, 640, 162, '#2e6f8e');
  rect(ctx, 0, 318, 640, 10, '#f7b267');
  waves(ctx, 21, 348, 6, 'rgba(255,255,255,0.35)');
  ellipse(ctx, 150, 360, 60, 7, 'rgba(255,190,110,0.55)');
  ellipse(ctx, 150, 392, 44, 6, 'rgba(255,190,110,0.4)');
  // lighthouse on the rocks
  poly(ctx, [[508, 480], [548, 356], [606, 356], [640, 480]], '#4a4a63');
  poly(ctx, [[548, 356], [606, 356], [600, 250], [554, 250]], '#f4efe6');
  poly(ctx, [[552, 318], [602, 318], [600, 282], [554, 282]],
    d.has('lighthouse-stripe') ? '#2a9d8f' : '#d64550');
  rect(ctx, 550, 228, 54, 24, '#33415e');
  rect(ctx, 562, 232, 30, 16, '#ffd97a');
  poly(ctx, [[544, 228], [610, 228], [577, 202]], '#d64550');
  glow(ctx, 577, 240, 46, 'rgba(255,217,122,0.5)');
  rect(ctx, 568, 326, 18, 30, '#33415e');
  // harbor houses
  house(ctx, 26, 330, 84, 78, '#f2d5a7', '#b5523c', d.has('window-dark') ? 1 : 3, 31);
  house(ctx, 122, 332, 70, 62, '#f7e3c3', '#8a5a44', 2, 37);
  // dock
  rect(ctx, 0, 428, 470, 14, '#7a5230');
  for (let x = 18; x < 470; x += 56) rect(ctx, x, 442, 10, 38, '#5f3f24');
  for (let x = 6; x < 470; x += 34) line(ctx, x, 428, x, 442, 2, 'rgba(0,0,0,0.25)');
  // flag pole + flag
  line(ctx, 92, 428, 92, 322, 4, '#4a3220');
  poly(ctx, [[92, 324], [92, 348], [132, 336]], d.has('flag-color') ? '#2a9d8f' : '#d64550');
  circle(ctx, 92, 320, 5, '#e8b64c');
  // boats
  boat(ctx, 300, 386, 1.15, '#b5523c', '#fdf6e3');
  if (!d.has('boat-missing')) boat(ctx, 448, 352, 0.8, '#2a7f9e', '#ffe3b3', -1);
  boat(ctx, 196, 352, 0.62, '#5d6f96', '#f4efe6');
  // crates, barrels, rope, cat, fisher
  roundRect(ctx, 330, 398, 34, 30, 3, '#a9713f');
  line(ctx, 330, 413, 364, 413, 3, '#7a5230'); line(ctx, 347, 398, 347, 428, 3, '#7a5230');
  roundRect(ctx, 368, 404, 26, 24, 8, '#8a5a44');
  ellipse(ctx, 381, 404, 13, 5, '#a9713f');
  ctx.strokeStyle = '#d9c39a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(150, 420, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(150, 420, 7, 0, Math.PI * 2); ctx.stroke();
  person(ctx, 262, 428, 1.05, '#2a7f9e', '#e8b64c');
  line(ctx, 272, 402, 322, 368, 2.6, '#4a3220');
  line(ctx, 322, 368, 322, 398, 1.4, 'rgba(255,255,255,0.8)');
  cat(ctx, 214, 428, 1, d.has('cat-color') ? '#8d99ae' : '#e8833a');
  lantern(ctx, 420, 396, 0.8, '#ff9f68');
  line(ctx, 420, 428, 420, 376, 3.4, '#4a3220');
}

function paintNightMarket(ctx, d) {
  skyGradient(ctx, [[0, '#141b3d'], [0.6, '#2b2a5e'], [1, '#4a3068']]);
  scatterStars(ctx, 41, 110, 200);
  moon(ctx, 556, 74, 30, '#f7ead0', d.has('moon-crescent') ? '#1d2350' : null);
  rect(ctx, 0, 408, 640, 72, '#241a38');
  scatterDots(ctx, 43, 60, 416, 472, ['rgba(255,200,130,0.25)', 'rgba(255,255,255,0.14)'], 2);
  // back rooftops
  poly(ctx, [[0, 210], [90, 168], [180, 210], [180, 300], [0, 300]], '#1d1a3a');
  poly(ctx, [[430, 200], [530, 156], [640, 200], [640, 300], [430, 300]], '#1d1a3a');
  scatterDots(ctx, 47, 26, 220, 290, ['#ffd97a'], 2.6);
  // lantern strings
  stringLights(ctx, 10, 96, 320, 70, 66, 9, ['#ff6b6b', '#ffd93d', '#6bcbef', '#ff9f68']);
  stringLights(ctx, 320, 70, 634, 104, 60, 9, ['#ffd93d', '#ff6b6b', '#95e06c', '#ff9f68']);
  lantern(ctx, 96, 196, 1.15, '#ff6b6b');
  lantern(ctx, 320, 168, 1.3, d.has('lantern-color') ? '#6bcbef' : '#ffd93d');
  lantern(ctx, 540, 198, 1.15, '#ff9f68');
  // left stall
  rect(ctx, 36, 308, 176, 100, '#5a3d5e');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[28 + i * 32, 308], [60 + i * 32, 308], [52 + i * 32, 268], [36 + i * 32, 268]],
      i % 2 ? '#f4efe6' : (d.has('awning-color') ? '#2a9d8f' : '#d64550'));
  }
  rect(ctx, 48, 348, 152, 12, '#7a5230');
  for (let i = 0; i < 5; i++) circle(ctx, 70 + i * 30, 340, 11, ['#ff9f68', '#ffd93d', '#ff6b6b', '#95e06c', '#ff9f68'][i]);
  for (let i = 0; i < 4; i++) roundRect(ctx, 62 + i * 36, 372, 24, 30, 4, ['#e8833a', '#c94f6d', '#2a9d8f', '#e8b64c'][i]);
  // right stall
  rect(ctx, 428, 308, 176, 100, '#3d4a6e');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[420 + i * 32, 308], [452 + i * 32, 308], [444 + i * 32, 268], [428 + i * 32, 268]],
      i % 2 ? '#ffd93d' : '#7b4b94');
  }
  rect(ctx, 440, 348, 152, 12, '#7a5230');
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 466 + i * 38, 338, 15, 10, '#f4efe6');
    circle(ctx, 466 + i * 38, 332, 6, ['#ff6b6b', '#95e06c', '#ffd93d', '#ff9f68'][i]);
  }
  if (d.has('cat-on-stall')) cat(ctx, 516, 348, 0.85, '#3a3a4a');
  // center sign post
  line(ctx, 320, 408, 320, 252, 6, '#4a3220');
  if (d.has('sign-shape')) circle(ctx, 320, 232, 24, '#ffd93d');
  else star(ctx, 320, 232, 27, '#ffd93d');
  glow(ctx, 320, 232, 52, 'rgba(255,217,61,0.4)');
  roundRect(ctx, 282, 272, 76, 24, 6, '#d64550');
  circle(ctx, 300, 284, 5, '#fdf6e3'); circle(ctx, 320, 284, 5, '#fdf6e3'); circle(ctx, 340, 284, 5, '#fdf6e3');
  // people + balloons + umbrella cart
  person(ctx, 262, 440, 1.15, '#2a9d8f', d.has('hat-missing') ? null : '#ffd93d');
  person(ctx, 368, 446, 1.05, '#c94f6d', '#6bcbef');
  person(ctx, 140, 452, 0.95, '#e8833a');
  if (!d.has('balloon-missing')) {
    line(ctx, 399, 388, 404, 352, 1.6, 'rgba(255,255,255,0.7)');
    ellipse(ctx, 406, 332, 17, 21, '#ff6b6b');
    ellipse(ctx, 400, 324, 6, 9, 'rgba(255,255,255,0.45)');
  }
  line(ctx, 392, 408, 380, 356, 1.6, 'rgba(255,255,255,0.7)');
  ellipse(ctx, 378, 336, 15, 19, '#6bcbef');
  poly(ctx, [[468, 452], [556, 452], [512, 404]], d.has('umbrella-color') ? '#95e06c' : '#ff9f68');
  line(ctx, 512, 452, 512, 470, 4, '#4a3220');
  // steam swirls over left stall
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const swirls = d.has('steam-less') ? 1 : 3;
  for (let i = 0; i < swirls; i++) {
    const x = 84 + i * 44;
    ctx.beginPath();
    ctx.moveTo(x, 330);
    ctx.bezierCurveTo(x - 8, 314, x + 8, 306, x, 290);
    ctx.stroke();
  }
}

function paintGardenTea(ctx, d) {
  skyGradient(ctx, [[0, '#8fd0f2'], [0.55, '#cdeffd'], [1, '#fdf3d8']]);
  sun(ctx, 566, 76, 30);
  cloud(ctx, 140, 76, 1.1, 'rgba(255,255,255,0.95)');
  cloud(ctx, 380, 54, 0.85, 'rgba(255,255,255,0.9)');
  if (d.has('cloud-extra')) cloud(ctx, 262, 128, 0.65, 'rgba(255,255,255,0.9)');
  bird(ctx, 470, 120, 0.9, '#4a6a8a'); bird(ctx, 505, 142, 0.75, '#4a6a8a');
  // rolling hills + lawn
  ellipse(ctx, 120, 470, 340, 130, '#8fce6e');
  ellipse(ctx, 560, 490, 360, 140, '#7cc45e');
  rect(ctx, 0, 420, 640, 60, '#6fb653');
  scatterDots(ctx, 61, 90, 392, 474, ['#ffffff', '#ffd94d', '#ffb7d5', '#c39bd3'], 2.6);
  // picket fence
  for (let x = 8; x < 640; x += 30) {
    poly(ctx, [[x, 356], [x + 9, 344], [x + 18, 356], [x + 18, 392], [x, 392]],
      x === 308 && d.has('fence-plank') ? '#e8833a' : '#fdf6e3');
  }
  rect(ctx, 0, 364, 640, 6, '#e8dcc0'); rect(ctx, 0, 380, 640, 6, '#e8dcc0');
  // apple tree
  rect(ctx, 96, 268, 20, 130, '#6b4527');
  line(ctx, 106, 300, 62, 252, 10, '#6b4527'); line(ctx, 106, 292, 152, 244, 10, '#6b4527');
  circle(ctx, 106, 196, 74, '#4e9b47');
  circle(ctx, 48, 238, 46, '#57a84e'); circle(ctx, 166, 238, 46, '#57a84e');
  circle(ctx, 106, 140, 48, '#5fb356');
  const apples = [[70, 180], [130, 160], [104, 216], [52, 232], [160, 226], [88, 128], [142, 196]];
  apples.forEach(([x, y], i) => {
    if (i === 2 && d.has('apple-missing')) return;
    circle(ctx, x, y, 8, '#e64545'); circle(ctx, x - 3, y - 3, 2.6, 'rgba(255,255,255,0.6)');
  });
  // birdhouse on post
  line(ctx, 548, 400, 548, 300, 6, '#6b4527');
  roundRect(ctx, 522, 252, 52, 52, 5, '#f2d5a7');
  poly(ctx, [[514, 254], [582, 254], [548, 222]], d.has('birdhouse-roof') ? '#2a9d8f' : '#d64550');
  circle(ctx, 548, 274, 10, '#4a3220');
  line(ctx, 548, 292, 548, 300, 4, '#6b4527');
  bird(ctx, 548, 240, 0.8, '#4a6a8a');
  // tea table
  ellipse(ctx, 330, 392, 118, 20, 'rgba(0,0,0,0.14)');
  rect(ctx, 322, 348, 16, 48, '#8a5a44');
  ellipse(ctx, 330, 348, 104, 22, '#fdf6e3');
  ellipse(ctx, 330, 344, 104, 22, '#ffffff');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, 330 + Math.cos(a) * 88, 344 + Math.sin(a) * 17, 5, '#ffb7d5');
  }
  // teapot + cups + cake stand
  const pot = d.has('teapot-color') ? '#7b4b94' : '#2a9d8f';
  ellipse(ctx, 292, 322, 30, 24, pot);
  poly(ctx, [[266, 318], [244, 306], [264, 332]], pot);
  ctx.strokeStyle = pot; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(326, 320, 13, -1.2, 1.2); ctx.stroke();
  ellipse(ctx, 292, 300, 15, 7, pot); circle(ctx, 292, 293, 6, '#e8b64c');
  const cups = d.has('cup-extra') ? [352, 384, 414] : [352, 384];
  for (const x of cups) {
    poly(ctx, [[x - 13, 330], [x + 13, 330], [x + 9, 346], [x - 9, 346]], '#ffffff');
    ellipse(ctx, x, 330, 13, 4, '#c97b4a');
    ellipse(ctx, x, 350, 17, 4, '#f2d5a7');
  }
  line(ctx, 262, 344, 262, 318, 4, '#c9a86a');
  ellipse(ctx, 262, 316, 30, 7, '#ffffff');
  poly(ctx, [[244, 314], [280, 314], [262, 292]], '#ffb7d5');
  circle(ctx, 262, 290, 6, '#e64545');
  // chairs
  for (const x of [196, 452]) {
    rect(ctx, x, 330, 10, 62, '#8a5a44'); rect(ctx, x + 34, 330, 10, 62, '#8a5a44');
    rect(ctx, x - 4, 356, 52, 9, '#a9713f');
    rect(ctx, x, 330, 44, 8, '#a9713f');
  }
  // butterfly, watering can, sleeping cat, flowers, stones
  const wing = d.has('butterfly-color') ? '#ff9f68' : '#7b4b94';
  ellipse(ctx, 452, 196, 15, 10, wing); ellipse(ctx, 482, 196, 15, 10, wing);
  ellipse(ctx, 456, 214, 11, 8, wing); ellipse(ctx, 478, 214, 11, 8, wing);
  ellipse(ctx, 467, 205, 4, 13, '#333');
  const canX = d.has('can-moved') ? 520 : 470;
  roundRect(ctx, canX, 420, 40, 30, 6, '#6bcbef');
  poly(ctx, [[canX, 428], [canX - 26, 408], [canX - 18, 402], [canX + 2, 420]], '#6bcbef');
  ctx.strokeStyle = '#4a90b8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(canX + 20, 418, 14, Math.PI, 0); ctx.stroke();
  ellipse(ctx, 140, 440, 34, 15, '#e8833a');
  circle(ctx, 168, 432, 13, '#e8833a');
  poly(ctx, [[158, 424], [162, 412], [168, 422]], '#e8833a');
  poly(ctx, [[170, 422], [178, 412], [180, 424]], '#e8833a');
  line(ctx, 160, 434, 174, 434, 2.4, '#8a4a1d');
  const beds = [[40, 452], [70, 464], [560, 458], [596, 446], [238, 466], [610, 468]];
  beds.forEach(([x, y], i) => {
    if (i === 3 && d.has('flower-missing')) return;
    flower(ctx, x, y, 1.1, ['#ff6b9d', '#ffd93d', '#c39bd3', '#ff9f68', '#ffffff', '#ff6b6b'][i]);
  });
  ellipse(ctx, 330, 452, 30, 9, '#cfd8dc'); ellipse(ctx, 392, 466, 34, 10, '#b0bec5');
  ellipse(ctx, 268, 466, 30, 9, '#cfd8dc');
}

function paintMountainShrine(ctx, d) {
  skyGradient(ctx, [[0, '#1c2347'], [0.5, '#5e4470'], [0.8, '#e88ca0'], [1, '#ffc98a']]);
  scatterStars(ctx, 71, 80, 170);
  const moonX = d.has('moon-moved') ? 118 : 92;
  moon(ctx, moonX, 82, 26, '#f7ead0', '#2a2c55');
  // mountain layers
  poly(ctx, [[-20, 330], [150, 150], [320, 330]], '#4a4a72');
  poly(ctx, [[110, 196], [150, 150], [190, 196], [168, 186], [150, 200], [132, 186]], '#e8ecf5');
  poly(ctx, [[300, 330], [500, 130], [680, 330]], '#3d3d63');
  const cap = d.has('snowcap-big') ? 62 : 40;
  poly(ctx, [[500 - cap, 130 + cap], [500, 130], [500 + cap, 130 + cap],
    [528, 130 + cap - 12], [500, 130 + cap + 6], [472, 130 + cap - 12]], '#e8ecf5');
  poly(ctx, [[120, 360], [320, 220], [520, 360]], '#2f3355');
  rect(ctx, 0, 344, 640, 136, '#26304a');
  // pines
  pine(ctx, 56, 420, 1.25, '#1f4d3a'); pine(ctx, 110, 448, 1.5, '#256145');
  if (!d.has('pine-missing')) pine(ctx, 586, 428, 1.35, '#1f4d3a');
  pine(ctx, 530, 458, 1.6, '#256145');
  pine(ctx, 168, 392, 0.95, '#2a6e50'); pine(ctx, 478, 388, 0.9, '#2a6e50');
  // shrine hall
  rect(ctx, 252, 268, 136, 84, '#6e3b2e');
  poly(ctx, [[236, 270], [404, 270], [372, 224], [268, 224]], '#33415e');
  rect(ctx, 262, 216, 116, 10, '#2a3550');
  rect(ctx, 296, 292, 48, 60, '#3a2418');
  rect(ctx, 304, 300, 32, 40, '#ffd97a');
  line(ctx, 320, 300, 320, 340, 3, '#6e3b2e');
  if (!d.has('bell-missing')) {
    line(ctx, 320, 268, 320, 282, 3, '#e8b64c');
    poly(ctx, [[308, 300], [332, 300], [326, 282], [314, 282]], '#e8b64c');
    circle(ctx, 320, 304, 4, '#c94f6d');
  }
  lantern(ctx, 272, 300, 0.75, '#ff9f68'); lantern(ctx, 368, 300, 0.75, '#ff9f68');
  // torii gate
  const torii = '#c93b3b';
  rect(ctx, 196, 330, 14, 118, torii); rect(ctx, 430, 330, 14, 118, torii);
  poly(ctx, [[168, 318], [472, 318], [458, 338], [182, 338]], torii);
  rect(ctx, 196, 362, 248, 12, torii);
  rect(ctx, 312, 338, 16, 24, torii);
  if (d.has('torii-banner')) {
    roundRect(ctx, 296, 374, 48, 40, 4, '#fdf6e3');
    circle(ctx, 320, 394, 11, '#c93b3b');
  }
  // stone path + lanterns
  poly(ctx, [[292, 480], [348, 480], [334, 400], [306, 400]], '#8d99ae');
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 320, 472 - i * 22, 26 - i * 3, 7, i === 1 && d.has('path-stone') ? '#e8b64c' : '#aab6c6');
  }
  for (const [x, lit] of [[252, true], [388, !d.has('stone-lantern-dark')]]) {
    rect(ctx, x - 6, 420, 12, 34, '#8d99ae');
    roundRect(ctx, x - 15, 392, 30, 28, 4, '#aab6c6');
    rect(ctx, x - 9, 398, 18, 16, lit ? '#ffd97a' : '#4a5568');
    if (lit) glow(ctx, x, 406, 34, 'rgba(255,217,122,0.5)');
    poly(ctx, [[x - 20, 394], [x + 20, 394], [x, 376]], '#6e7b8f');
  }
  // fox statues with scarves
  for (const [x, scarf] of [[222, '#d64550'], [418, d.has('fox-scarf') ? '#2a9d8f' : '#d64550']]) {
    ellipse(ctx, x, 452, 20, 24, '#c9cfda');
    circle(ctx, x, 420, 14, '#c9cfda');
    poly(ctx, [[x - 12, 412], [x - 8, 394], [x - 2, 410]], '#c9cfda');
    poly(ctx, [[x + 2, 410], [x + 8, 394], [x + 12, 412]], '#c9cfda');
    rect(ctx, x - 13, 430, 26, 9, scarf);
    circle(ctx, x - 5, 420, 2.2, '#333'); circle(ctx, x + 5, 420, 2.2, '#333');
    rect(ctx, x - 24, 472, 48, 8, '#6e7b8f');
  }
  // prayer flags
  const flagCols = ['#6bcbef', '#ffffff', '#e64545', '#95e06c', '#ffd93d'];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 60 + t * 220, y = 268 + Math.sin(t * Math.PI) * 26;
    const c = i === 4 && d.has('flag-color') ? '#ff6b9d' : flagCols[i % 5];
    poly(ctx, [[x, y], [x + 20, y + 3], [x + 18, y + 22], [x + 2, y + 19]], c);
  }
  line(ctx, 56, 266, 284, 266, 2, 'rgba(255,255,255,0.5)');
  // fireflies
  const rng = mulberry32(73);
  for (let i = 0; i < 14; i++) {
    const x = 30 + rng() * 580, y = 360 + rng() * 100;
    glow(ctx, x, y, 9, 'rgba(220,255,150,0.5)');
    circle(ctx, x, y, 2.2, '#eaffb0');
  }
  if (d.has('fireflies-extra')) {
    const cluster = mulberry32(79);
    for (let i = 0; i < 9; i++) {
      const x = 128 + cluster() * 76, y = 408 + cluster() * 52;
      glow(ctx, x, y, 11, 'rgba(220,255,150,0.65)');
      circle(ctx, x, y, 2.8, '#eaffb0');
    }
  }
}

function paintSnowVillage(ctx, d) {
  skyGradient(ctx, [[0, '#16224d'], [0.6, '#2c4470'], [1, '#5e7ba6']]);
  scatterStars(ctx, 83, 120, 210);
  moon(ctx, 84, 76, 28, '#f7ead0', d.has('moon-crescent') ? '#1a2a55' : null);
  if (d.has('big-star')) star(ctx, 540, 70, 17, '#ffd93d');
  else star(ctx, 540, 70, 9, '#ffe9a8');
  poly(ctx, [[-20, 320], [180, 210], [380, 320]], '#7e97ba');
  poly(ctx, [[300, 320], [500, 196], [680, 320]], '#6d87ad');
  rect(ctx, 0, 318, 640, 162, '#eef3fa');
  ellipse(ctx, 140, 470, 300, 60, '#e2ebf7'); ellipse(ctx, 540, 486, 300, 56, '#e2ebf7');
  scatterDots(ctx, 89, 70, 330, 474, ['rgba(255,255,255,0.9)'], 2.4);
  // houses with snowy roofs + chimney smoke
  house(ctx, 40, 356, 104, 84, '#8a5a44', '#5e3a2e', 3, 91);
  poly(ctx, [[32, 272], [152, 272], [92, 226]], '#ffffff');
  rect(ctx, 118, 218, 16, 30, '#6e4a38');
  const puffs = d.has('smoke-less') ? 1 : 3;
  for (let i = 0; i < puffs; i++) {
    circle(ctx, 128 + i * 14, 204 - i * 20, 9 + i * 4, 'rgba(240,244,250,0.85)');
  }
  if (!d.has('wreath-missing')) {
    ctx.strokeStyle = '#2a7d4f'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(92, 330, 13, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, 92, 317, 4.4, '#e64545'); circle(ctx, 80, 336, 3.6, '#ffd93d'); circle(ctx, 104, 336, 3.6, '#ffd93d');
  }
  house(ctx, 470, 362, 112, 92, '#5e6e8a', '#3d4a63', 3, 97);
  if (!d.has('roof-snow-missing')) poly(ctx, [[462, 270], [590, 270], [526, 220]], '#ffffff');
  else poly(ctx, [[462, 270], [590, 270], [526, 220]], '#3d4a63');
  house(ctx, 252, 344, 84, 68, '#a9713f', '#6e3b2e', 2, 101);
  poly(ctx, [[244, 276], [344, 276], [294, 238]], '#ffffff');
  stringLights(ctx, 250, 300, 340, 300, 22, 7, ['#ff6b6b', '#ffd93d', '#6bcbef', '#95e06c'], 4);
  // pines with ornaments
  pine(ctx, 196, 400, 1.35, '#1f5c46', '#ffffff');
  pine(ctx, 420, 412, 1.5, '#1f5c46', '#ffffff');
  pine(ctx, 606, 428, 1.25, '#256b50', '#ffffff');
  const orn = [[420, 330], [402, 362], [438, 362], [412, 392], [430, 392]];
  orn.forEach(([x, y], i) => {
    circle(ctx, x, y, 5.4, i === 0 && d.has('ornament-color') ? '#6bcbef' : ['#e64545', '#ffd93d', '#ff9f68', '#e64545', '#ffd93d'][i]);
  });
  star(ctx, 420, 306, 10, '#ffd93d');
  // lamp post
  line(ctx, 356, 440, 356, 348, 5, '#33415e');
  const lampLit = !d.has('lamp-dark');
  circle(ctx, 356, 340, 11, lampLit ? '#ffd97a' : '#5e6e8a');
  if (lampLit) glow(ctx, 356, 340, 44, 'rgba(255,217,122,0.55)');
  poly(ctx, [[342, 334], [370, 334], [356, 318]], '#33415e');
  // snowman
  circle(ctx, 150, 440, 30, '#ffffff'); circle(ctx, 150, 392, 21, '#ffffff'); circle(ctx, 150, 358, 15, '#ffffff');
  circle(ctx, 145, 354, 2.4, '#222'); circle(ctx, 155, 354, 2.4, '#222');
  if (!d.has('carrot-missing')) poly(ctx, [[150, 358], [150, 364], [172, 361]], '#e8833a');
  rect(ctx, 132, 370, 36, 9, d.has('scarf-color') ? '#2a9d8f' : '#d64550');
  rect(ctx, 158, 376, 10, 26, d.has('scarf-color') ? '#2a9d8f' : '#d64550');
  circle(ctx, 150, 390, 3, '#222'); circle(ctx, 150, 404, 3, '#222');
  line(ctx, 132, 392, 104, 372, 4.4, '#6b4527'); line(ctx, 168, 392, 196, 376, 4.4, '#6b4527');
  rect(ctx, 136, 330, 28, 6, '#222'); rect(ctx, 141, 310, 18, 22, '#222');
  // kids + sled
  person(ctx, 262, 452, 0.95, '#d64550', d.has('kid-hat') ? '#95e06c' : '#ffd93d');
  person(ctx, 308, 458, 0.85, '#2a7f9e', '#ff9f68');
  const sled = d.has('sled-color') ? '#7b4b94' : '#c93b3b';
  poly(ctx, [[470, 452], [540, 452], [532, 438], [478, 438]], sled);
  line(ctx, 466, 458, 548, 458, 4, '#8a5a44');
  line(ctx, 478, 452, 478, 458, 4, '#8a5a44'); line(ctx, 532, 452, 532, 458, 4, '#8a5a44');
  circle(ctx, 505, 430, 13, '#ffffff');
  cat(ctx, 576, 466, 0.9, '#3a3a4a');
  scatterDots(ctx, 103, 40, 20, 300, ['rgba(255,255,255,0.75)'], 2.2);
}

function paintObservatory(ctx, d) {
  skyGradient(ctx, [[0, '#070b26'], [0.55, '#141b45'], [1, '#2b2a5e']]);
  scatterStars(ctx, 107, 190, 320);
  // aurora bands
  const aurora = 'rgba(110,255,190,0.20)';
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = aurora;
    ctx.beginPath();
    ctx.moveTo(-20, 90 + i * 34);
    ctx.bezierCurveTo(180, 30 + i * 34, 420, 150 + i * 30, 660, 60 + i * 34);
    ctx.lineTo(660, 96 + i * 34);
    ctx.bezierCurveTo(420, 186 + i * 30, 180, 66 + i * 34, -20, 126 + i * 34);
    ctx.closePath(); ctx.fill();
  }
  // ringed planet + small planet + comet
  glow(ctx, 520, 108, 64, 'rgba(255,190,140,0.35)');
  circle(ctx, 520, 108, 34, '#e8a87c');
  ellipse(ctx, 508, 96, 16, 9, '#d98e63'); ellipse(ctx, 534, 122, 13, 7, '#d98e63');
  if (!d.has('planet-ring-missing')) {
    ctx.strokeStyle = '#f2d5a7'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(520, 112, 58, 15, -0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(242,213,167,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(520, 112, 70, 19, -0.32, 0, Math.PI * 2); ctx.stroke();
  }
  circle(ctx, 116, 150, 17, d.has('small-planet-color') ? '#ff8fb2' : '#6bcbef');
  ellipse(ctx, 108, 142, 8, 5, '#95e06c'); ellipse(ctx, 124, 158, 7, 4, '#95e06c');
  if (!d.has('comet-missing')) {
    const grad = ctx.createLinearGradient(250, 66, 168, 118);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(1, 'rgba(140,220,255,0)');
    ctx.strokeStyle = grad; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(252, 64); ctx.lineTo(172, 116); ctx.stroke();
    circle(ctx, 254, 63, 7, '#ffffff');
    glow(ctx, 254, 63, 26, 'rgba(180,230,255,0.6)');
  }
  // constellation (ladder of stars)
  const cons = [[330, 90], [366, 122], [398, 104], [430, 140], [404, 176], [362, 168]];
  ctx.strokeStyle = 'rgba(180,220,255,0.55)'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  cons.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  cons.forEach(([x, y]) => star(ctx, x, y, 7, '#cfe8ff'));
  if (d.has('constellation-extra')) star(ctx, 452, 96, 8, '#ffd93d');
  if (!d.has('satellite-missing')) {
    rect(ctx, 176, 196, 22, 13, '#c9cfda');
    rect(ctx, 146, 194, 26, 16, '#3d6ea5'); rect(ctx, 202, 194, 26, 16, '#3d6ea5');
    circle(ctx, 187, 202, 3.4, '#e64545');
    line(ctx, 187, 196, 187, 182, 2.4, '#c9cfda'); circle(ctx, 187, 180, 3, '#ffd93d');
  }
  // hills + observatory
  ellipse(ctx, 320, 560, 520, 190, '#1d2a4a');
  ellipse(ctx, 90, 520, 300, 130, '#24365e');
  rect(ctx, 238, 330, 164, 108, '#8d99ae');
  rect(ctx, 238, 330, 164, 14, '#6e7b8f');
  ctx.fillStyle = '#c9cfda';
  ctx.beginPath(); ctx.arc(320, 332, 86, Math.PI, 0); ctx.closePath(); ctx.fill();
  poly(ctx, [[312, 248], [344, 248], [402, 196], [388, 182]], '#33415e');
  poly(ctx, [[388, 182], [402, 196], [414, 186], [400, 172]], '#e8b64c');
  rect(ctx, 300, 386, 40, 52, '#3a2418');
  circle(ctx, 332, 412, 3.4, '#e8b64c');
  rect(ctx, 258, 360, 26, 30, d.has('dome-window-dark') ? '#33415e' : '#ffd97a');
  rect(ctx, 356, 360, 26, 30, '#ffd97a');
  line(ctx, 271, 360, 271, 390, 2.4, '#6e7b8f'); line(ctx, 369, 360, 369, 390, 2.4, '#6e7b8f');
  // dome flag
  line(ctx, 320, 246, 320, 208, 3.4, '#c9cfda');
  poly(ctx, [[320, 208], [320, 228], [350, 218]], d.has('dome-flag') ? '#2a9d8f' : '#d64550');
  // cabin + telescope on tripod + owl branch
  house(ctx, 66, 448, 96, 70, '#6e4a38', '#4a3220', 2, 109);
  const smoke = d.has('cabin-smoke-less') ? 1 : 3;
  for (let i = 0; i < smoke; i++) circle(ctx, 140 + i * 12, 356 - i * 18, 8 + i * 3.4, 'rgba(230,238,250,0.8)');
  rect(ctx, 132, 368, 14, 24, '#5e3a2e');
  const scope = d.has('telescope-color') ? '#c94f6d' : '#e8b64c';
  poly(ctx, [[470, 402], [540, 356], [552, 370], [482, 416]], scope);
  poly(ctx, [[540, 356], [552, 370], [566, 360], [554, 346]], '#33415e');
  line(ctx, 492, 410, 470, 456, 5, '#8d99ae');
  line(ctx, 492, 410, 516, 456, 5, '#8d99ae');
  line(ctx, 492, 410, 492, 456, 5, '#6e7b8f');
  person(ctx, 452, 452, 1, '#2a7f9e', '#d64550');
  line(ctx, 560, 470, 640, 420, 9, '#3a2a1e');
  line(ctx, 592, 448, 622, 408, 6, '#3a2a1e');
  if (!d.has('owl-missing')) {
    ellipse(ctx, 596, 414, 15, 19, '#8a5a44');
    circle(ctx, 596, 394, 13, '#a9713f');
    poly(ctx, [[585, 386], [588, 374], [594, 384]], '#8a5a44');
    poly(ctx, [[598, 384], [604, 374], [607, 386]], '#8a5a44');
    circle(ctx, 591, 394, 4.6, '#ffffff'); circle(ctx, 601, 394, 4.6, '#ffffff');
    circle(ctx, 591, 394, 2.2, '#222'); circle(ctx, 601, 394, 2.2, '#222');
    poly(ctx, [[593, 400], [599, 400], [596, 405]], '#e8b64c');
    ellipse(ctx, 596, 418, 9, 12, '#f2d5a7');
  }
  pine(ctx, 196, 462, 1.1, '#14332a'); pine(ctx, 452, 470, 0.9, '#14332a');
  lantern(ctx, 420, 436, 0.8, d.has('lantern-color') ? '#ff8fb2' : '#ffd93d');
  line(ctx, 420, 468, 420, 414, 3.4, '#4a3220');
  if (d.has('big-star-color')) star(ctx, 70, 66, 13, '#ff9f68');
  else star(ctx, 70, 66, 13, '#ffd93d');
}

export const SCENE_PAINTERS = {
  harbor: paintHarborDawn,
  market: paintNightMarket,
  garden: paintGardenTea,
  shrine: paintMountainShrine,
  snow: paintSnowVillage,
  observatory: paintObservatory,
};
