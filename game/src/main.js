// main.js — Twin Lanterns game flow: menu of six painted scenes, twin-panel
// hunting with combo scoring, misclick time penalties, limited hints, a
// magnifier lens, keyboard crosshair play, stars and saved progress.

import { LEVELS, TOTAL_DIFFS } from './levels.js';
import { SCENE_PAINTERS } from './scenes.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'twin-lanterns-v1';
const COMBO_WINDOW = 8000;      // ms between finds to keep the chain alive
const MISS_TIME_PENALTY = 5;    // seconds
const MISS_SCORE_PENALTY = 25;
const HINT_COST = 150;
const FIND_BASE = 100;
const TIME_BONUS_PER_SEC = 10;
const HIT_PAD = 8;              // extra panel px of click tolerance beyond each radius

let save = loadSave();
let game = null;          // active run state, null on the menu
let rafId = null;
let lastFrame = 0;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return { unlocked: 1, stars: {}, best: {}, ...JSON.parse(raw) };
  } catch { /* fresh save */ }
  return { unlocked: 1, stars: {}, best: {} };
}
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
}

/* ---------------- menu ---------------- */

function renderMenu() {
  game = null;
  cancelAnimationFrame(rafId);
  $('hud').classList.add('hidden');
  $('stage').classList.add('hidden');
  $('overlay-screen').classList.add('hidden');
  $('menu').classList.remove('hidden');
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  const totalBest = Object.values(save.best).reduce((a, b) => a + b, 0);
  $('menu-stats').textContent =
    `🏮 ${TOTAL_DIFFS} differences hide across ${LEVELS.length} scenes` +
    (totalStars ? ` · ★ ${totalStars}/${LEVELS.length * 3} stars · best total ${totalBest.toLocaleString()}` : '');
  const grid = $('level-grid');
  grid.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const locked = i >= save.unlocked;
    const card = document.createElement('button');
    card.className = 'level-card';
    card.disabled = locked;
    const thumb = document.createElement('canvas');
    thumb.width = 640; thumb.height = 480;
    SCENE_PAINTERS[level.scene](thumb.getContext('2d'), new Set());
    card.appendChild(thumb);
    const stars = save.stars[level.id] || 0;
    const body = document.createElement('div');
    body.className = 'lc-body';
    body.innerHTML =
      `<div class="lc-name">${level.icon} ${i + 1}. ${level.name}</div>` +
      `<div class="lc-meta">${level.tagline}<br>` +
      `${level.diffs.length} differences · ${fmtTime(level.time)} on the clock` +
      (save.best[level.id] ? ` · best ${save.best[level.id].toLocaleString()}` : '') + `</div>` +
      `<div class="lc-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`;
    card.appendChild(body);
    if (locked) {
      const lock = document.createElement('div');
      lock.className = 'lc-lock'; lock.textContent = '🔒';
      card.appendChild(lock);
    }
    card.addEventListener('click', () => { sfx.unlock(); sfx.click(); startLevel(i); });
    grid.appendChild(card);
  });
}

/* ---------------- run setup ---------------- */

function panelEls(side) {
  const root = $(side === 0 ? 'panel-left' : 'panel-right');
  return { scene: root.querySelector('.scene'), overlay: root.querySelector('.overlay') };
}

function startLevel(index) {
  const level = LEVELS[index];
  game = {
    index, level,
    found: new Set(),
    score: 0, combo: 0, lastFindAt: 0,
    misses: 0, hintsLeft: level.hints, hintsUsed: 0,
    timeLeft: level.time, timeTotal: level.time,
    particles: [], marks: [], hintMark: null,
    crosshair: { panel: 1, x: 320, y: 240, visible: false },
    zoom: false, paused: false, over: false, lastTickSec: -1,
    startedAt: performance.now(),
  };
  $('menu').classList.add('hidden');
  $('overlay-screen').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('stage').classList.remove('hidden');
  const paint = SCENE_PAINTERS[level.scene];
  paint(panelEls(0).scene.getContext('2d'), new Set());
  paint(panelEls(1).scene.getContext('2d'), new Set(level.diffs.map((d) => d.id)));
  $('hud-level-name').textContent = `${level.icon} ${level.name}`;
  const dots = $('hud-found-dots');
  dots.innerHTML = '';
  level.diffs.forEach(() => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dots.appendChild(dot);
  });
  $('btn-zoom').classList.remove('active');
  toast(`Click either picture — find ${level.diffs.length} differences!`);
  updateHud();
  cancelAnimationFrame(rafId);
  lastFrame = performance.now();
  rafId = requestAnimationFrame(frame);
}

function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function updateHud() {
  if (!game) return;
  const remaining = game.level.diffs.length - game.found.size;
  $('remaining-num').textContent = remaining;
  $('hud-timer').textContent = fmtTime(game.timeLeft);
  $('hud-timer').classList.toggle('low', game.timeLeft <= 20 && !game.over);
  const fill = $('timer-fill');
  fill.style.width = `${Math.max(0, (game.timeLeft / game.timeTotal) * 100)}%`;
  fill.classList.toggle('low', game.timeLeft <= 20);
  $('hud-score').textContent = game.score.toLocaleString();
  $('hud-combo').textContent = game.combo >= 2 ? `🔥 combo ×${Math.min(game.combo, 5)}` : '';
  const hintBtn = $('btn-hint');
  hintBtn.textContent = `💡 Hint ×${game.hintsLeft} (−${HINT_COST})`;
  hintBtn.disabled = game.hintsLeft <= 0 || game.over;
  [...$('hud-found-dots').children].forEach((dot, i) => {
    dot.classList.toggle('found', i < game.found.size);
  });
}

let toastTimer = null;
function toast(text, bad = false) {
  const el = $('toast');
  el.textContent = text;
  el.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = ''; }, 2600);
}

/* ---------------- core actions ---------------- */

function markAt(panel, x, y) {
  if (!game || game.over || game.paused) return 'inactive';
  // nearest unfound difference within its radius wins the click
  let best = null, bestDist = Infinity;
  for (const diff of game.level.diffs) {
    if (game.found.has(diff.id)) continue;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= diff.r + HIT_PAD && dist < bestDist) { best = diff; bestDist = dist; }
  }
  if (best) {
    const now = performance.now();
    game.combo = now - game.lastFindAt <= COMBO_WINDOW ? game.combo + 1 : 1;
    game.lastFindAt = now;
    const gained = FIND_BASE * Math.min(game.combo, 5);
    game.score += gained;
    game.found.add(best.id);
    if (game.hintMark && game.hintMark.id === best.id) game.hintMark = null;
    spawnBurst(best.x, best.y);
    game.marks.push({ x: best.x, y: best.y, text: `+${gained}`, born: now, color: '#ffd97a' });
    sfx.find(game.combo);
    toast(`✨ ${best.label} (+${gained})`);
    updateHud();
    if (game.found.size === game.level.diffs.length) finishLevel(true);
    return 'found';
  }
  // clicking an already-found difference is free; anything else is a miss
  for (const diff of game.level.diffs) {
    if (game.found.has(diff.id) && Math.hypot(diff.x - x, diff.y - y) <= diff.r + HIT_PAD) return 'already';
  }
  game.misses += 1;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - MISS_TIME_PENALTY);
  game.score = Math.max(0, game.score - MISS_SCORE_PENALTY);
  game.marks.push({ x, y, text: `−${MISS_TIME_PENALTY}s`, born: performance.now(), color: '#ff8f8f', panel });
  sfx.miss();
  toast(`✗ Nothing different there — −${MISS_TIME_PENALTY} seconds`, true);
  updateHud();
  if (game.timeLeft <= 0) finishLevel(false);
  return 'miss';
}

function useHint() {
  if (!game || game.over || game.paused || game.hintsLeft <= 0) return false;
  if (game.hintMark && performance.now() < game.hintMark.until) return false;
  const remaining = game.level.diffs.filter((d) => !game.found.has(d.id));
  if (!remaining.length) return false;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintMark = { id: pick.id, x: pick.x, y: pick.y, until: performance.now() + 2600 };
  sfx.hint();
  toast(`💡 A lantern glows near one difference (−${HINT_COST})`);
  updateHud();
  return true;
}

function spawnBurst(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 40 + Math.random() * 130;
    game.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40,
      born: performance.now(), life: 650 + Math.random() * 450,
      r: 2 + Math.random() * 3.4,
      color: ['#ffd97a', '#ff9f68', '#fff3d6', '#95e06c'][i % 4],
    });
  }
}

function starsFor() {
  const timeFrac = game.timeLeft / game.timeTotal;
  if (game.hintsUsed === 0 && game.misses <= 1 && timeFrac >= 0.3) return 3;
  if (game.hintsUsed <= 1 && game.misses <= 3) return 2;
  return 1;
}

function finishLevel(won) {
  if (!game || game.over) return;
  game.over = true;
  $('lens').classList.add('hidden');
  const level = game.level;
  if (won) {
    const timeBonus = Math.floor(game.timeLeft) * TIME_BONUS_PER_SEC;
    game.score += timeBonus;
    const stars = starsFor();
    save.stars[level.id] = Math.max(save.stars[level.id] || 0, stars);
    save.best[level.id] = Math.max(save.best[level.id] || 0, game.score);
    save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length, game.index + 2));
    persist();
    sfx.clear();
    const last = game.index === LEVELS.length - 1;
    const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
    showOverlay(`
      <h2>${last ? '🏮 Every lantern lit!' : '✨ Scene complete!'}</h2>
      <div class="big-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <p>${last
        ? `You found all ${TOTAL_DIFFS} differences across the six scenes — ${totalStars}/${LEVELS.length * 3} stars in total. The twins can rest now.`
        : `Every difference in <b>${level.name}</b> found with ${fmtTime(game.timeLeft)} to spare.`}</p>
      <div class="stat-rows">
        <div><span>Finds</span><b>${game.found.size}/${level.diffs.length}</b></div>
        <div><span>Time bonus</span><b>+${timeBonus.toLocaleString()}</b></div>
        <div><span>Misses / hints</span><b>${game.misses} / ${game.hintsUsed}</b></div>
        <div><span>Score</span><b>${game.score.toLocaleString()}</b></div>
      </div>
      <p class="star-rule">★★★ needs: no hints · ≤1 miss · ≥30% time left</p>
      <div class="btn-row">
        ${last ? '' : `<button class="big-btn" id="ov-next">Next scene →</button>`}
        <button class="ghost-btn" id="ov-replay">↻ Replay</button>
        <button class="ghost-btn" id="ov-menu">☰ Scenes</button>
      </div>`);
    if (!last) $('ov-next').addEventListener('click', () => startLevel(game.index + 1));
  } else {
    sfx.fail();
    showOverlay(`
      <h2>🌑 The lanterns burned out</h2>
      <p>${game.level.diffs.length - game.found.size} difference${game.level.diffs.length - game.found.size === 1 ? '' : 's'}
        in <b>${level.name}</b> stayed hidden. The twin keeps its secrets… this time.</p>
      <div class="stat-rows">
        <div><span>Found</span><b>${game.found.size}/${level.diffs.length}</b></div>
        <div><span>Misses / hints</span><b>${game.misses} / ${game.hintsUsed}</b></div>
        <div><span>Score</span><b>${game.score.toLocaleString()}</b></div>
      </div>
      <div class="btn-row">
        <button class="big-btn" id="ov-replay">↻ Try again</button>
        <button class="ghost-btn" id="ov-menu">☰ Scenes</button>
      </div>`);
  }
  $('ov-replay').addEventListener('click', () => startLevel(game.index));
  $('ov-menu').addEventListener('click', renderMenu);
  updateHud();
}

function showOverlay(html) {
  $('overlay-card').innerHTML = html;
  $('overlay-screen').classList.remove('hidden');
}

function togglePause(force) {
  if (!game || game.over) return;
  game.paused = force !== undefined ? force : !game.paused;
  if (game.paused) {
    game.pausedAt = performance.now();
    $('lens').classList.add('hidden');
    showOverlay(`
      <h2>⏸ Paused</h2>
      <p>The lanterns wait. ${game.level.diffs.length - game.found.size} differences still hide in <b>${game.level.name}</b>.</p>
      <div class="btn-row">
        <button class="big-btn" id="ov-resume">▶ Keep hunting</button>
        <button class="ghost-btn" id="ov-restart">↻ Restart</button>
        <button class="ghost-btn" id="ov-menu">☰ Scenes</button>
      </div>`);
    $('ov-resume').addEventListener('click', () => togglePause(false));
    $('ov-restart').addEventListener('click', () => startLevel(game.index));
    $('ov-menu').addEventListener('click', renderMenu);
  } else {
    const shift = performance.now() - (game.pausedAt || performance.now());
    if (game.lastFindAt) game.lastFindAt += shift;
    if (game.hintMark) game.hintMark.until += shift;
    $('overlay-screen').classList.add('hidden');
  }
}

/* ---------------- rendering loop ---------------- */

function frame(now) {
  if (!game) return;
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!game.paused && !game.over) {
    game.timeLeft -= dt;
    const sec = Math.ceil(game.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== game.lastTickSec) { game.lastTickSec = sec; sfx.tick(); }
    if (game.combo > 0 && now - game.lastFindAt > COMBO_WINDOW) game.combo = 0;
    if (game.combo >= 2) {
      const left = Math.max(0, (COMBO_WINDOW - (now - game.lastFindAt)) / 1000);
      $('hud-combo').textContent = `🔥 combo ×${Math.min(game.combo, 5)} · ${left.toFixed(1)}s`;
    }
    if (game.timeLeft <= 0) { game.timeLeft = 0; updateHud(); finishLevel(false); }
    else updateHud();
  }
  drawOverlays(now, dt);
  rafId = requestAnimationFrame(frame);
}

function drawOverlays(now, dt) {
  for (let side = 0; side < 2; side++) {
    const ctx = panelEls(side).overlay.getContext('2d');
    ctx.clearRect(0, 0, 640, 480);
    // found markers: gold ring + check on both panels
    for (const diff of game.level.diffs) {
      if (!game.found.has(diff.id)) continue;
      const pulse = 1 + Math.sin(now / 380 + diff.x) * 0.05;
      ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 4;
      ctx.shadowColor = 'rgba(255,190,80,0.9)'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.72 * pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,243,214,0.95)'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(diff.x - 9, diff.y + 1);
      ctx.lineTo(diff.x - 2, diff.y + 9);
      ctx.lineTo(diff.x + 11, diff.y - 9);
      ctx.stroke();
    }
    // hint beacon
    if (game.hintMark && now < game.hintMark.until) {
      const t = (game.hintMark.until - now) / 2600;
      const r = 16 + (1 - t) * 46;
      ctx.strokeStyle = `rgba(255,217,122,${0.35 + t * 0.6})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(game.hintMark.x, game.hintMark.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,217,122,0.95)';
      ctx.beginPath(); ctx.arc(game.hintMark.x, game.hintMark.y, 5, 0, Math.PI * 2); ctx.fill();
    }
    // particles (both panels celebrate a find)
    game.particles = game.particles.filter((p) => now - p.born < p.life);
    for (const p of game.particles) {
      const age = (now - p.born) / 1000;
      const px = p.x + p.vx * age;
      const py = p.y + p.vy * age + 190 * age * age;
      ctx.globalAlpha = Math.max(0, 1 - (now - p.born) / p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // floating score / penalty text (penalty only on the clicked panel)
    game.marks = game.marks.filter((m) => now - m.born < 1150);
    for (const m of game.marks) {
      if (m.panel !== undefined && m.panel !== side) continue;
      const age = (now - m.born) / 1150;
      ctx.globalAlpha = 1 - age * age;
      ctx.font = 'bold 25px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(16,20,47,0.85)';
      const y = m.y - 26 - age * 44;
      ctx.strokeText(m.text, m.x, y);
      ctx.fillStyle = m.color;
      ctx.fillText(m.text, m.x, y);
    }
    ctx.globalAlpha = 1;
    // keyboard crosshair
    const ch = game.crosshair;
    if (ch.visible && ch.panel === side && !game.over) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6;
      ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 5;
      ctx.beginPath(); ctx.arc(ch.x, ch.y, 17, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ch.x - 26, ch.y); ctx.lineTo(ch.x - 8, ch.y);
      ctx.moveTo(ch.x + 8, ch.y); ctx.lineTo(ch.x + 26, ch.y);
      ctx.moveTo(ch.x, ch.y - 26); ctx.lineTo(ch.x, ch.y - 8);
      ctx.moveTo(ch.x, ch.y + 8); ctx.lineTo(ch.x, ch.y + 26);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }
}

/* ---------------- input ---------------- */

function panelPoint(event, side) {
  const rect = panelEls(side).overlay.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 640,
    y: ((event.clientY - rect.top) / rect.height) * 480,
  };
}

for (let side = 0; side < 2; side++) {
  const overlay = panelEls(side).overlay;
  overlay.addEventListener('pointerdown', (event) => {
    sfx.unlock();
    const p = panelPoint(event, side);
    markAt(side, p.x, p.y);
  });
  overlay.addEventListener('pointermove', (event) => {
    if (!game || !game.zoom || game.paused || game.over) return;
    const p = panelPoint(event, side);
    showLens(side, p.x, p.y, event.clientX, event.clientY);
  });
  overlay.addEventListener('pointerleave', () => $('lens').classList.add('hidden'));
}

function showLens(side, x, y, clientX, clientY) {
  const lens = $('lens');
  const ctx = lens.getContext('2d');
  const zoom = 2.1, view = 220 / zoom;
  ctx.clearRect(0, 0, 220, 220);
  ctx.drawImage(panelEls(side).scene,
    x - view / 2, y - view / 2, view, view, 0, 0, 220, 220);
  ctx.strokeStyle = 'rgba(255,217,122,0.85)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110 - 14, 110); ctx.lineTo(110 + 14, 110);
  ctx.moveTo(110, 110 - 14); ctx.lineTo(110, 110 + 14);
  ctx.stroke();
  lens.style.left = `${clientX - 110}px`;
  lens.style.top = `${clientY - 110}px`;
  lens.classList.remove('hidden');
}

function toggleZoom() {
  if (!game) return;
  game.zoom = !game.zoom;
  $('btn-zoom').classList.toggle('active', game.zoom);
  if (!game.zoom) $('lens').classList.add('hidden');
  toast(game.zoom ? '🔍 Magnifier on — hover a picture to inspect it' : '🔍 Magnifier off');
}

$('btn-menu').addEventListener('click', () => { sfx.click(); renderMenu(); });
$('btn-hint').addEventListener('click', () => { sfx.unlock(); useHint(); });
$('btn-zoom').addEventListener('click', () => { sfx.click(); toggleZoom(); });
$('btn-pause').addEventListener('click', () => togglePause());
$('btn-mute').addEventListener('click', (e) => {
  sfx.setMuted(!sfx.muted);
  e.currentTarget.textContent = sfx.muted ? '🔇' : '🔊';
});

document.addEventListener('keydown', (event) => {
  if (!game) return;
  const key = event.key.toLowerCase();
  if (key === 'escape') { if (game.paused) togglePause(false); else renderMenu(); return; }
  if (key === 'p') { togglePause(); return; }
  if (game.paused || game.over) return;
  if (key === 'h') { sfx.unlock(); useHint(); return; }
  if (key === 'z') { toggleZoom(); return; }
  if (key === 'r') { startLevel(game.index); return; }
  const ch = game.crosshair;
  const step = event.shiftKey ? 42 : 14;
  if (key === 'tab') { event.preventDefault(); ch.panel = 1 - ch.panel; ch.visible = true; }
  else if (key === 'arrowleft' || key === 'a') { ch.x = Math.max(0, ch.x - step); ch.visible = true; }
  else if (key === 'arrowright' || key === 'd') { ch.x = Math.min(640, ch.x + step); ch.visible = true; }
  else if (key === 'arrowup' || key === 'w') { ch.y = Math.max(0, ch.y - step); ch.visible = true; }
  else if (key === 'arrowdown' || key === 's') { ch.y = Math.min(480, ch.y + step); ch.visible = true; }
  else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    sfx.unlock();
    markAt(ch.panel, ch.x, ch.y);
  } else return;
  if (key.startsWith('arrow')) event.preventDefault();
});

renderMenu();

// Test hooks: let automated playtests drive the real game logic.
window.__twinLanterns = {
  levels: LEVELS,
  startLevel,
  markAt,
  useHint,
  togglePause,
  state: () => game && {
    index: game.index, found: [...game.found], score: game.score,
    combo: game.combo, misses: game.misses, hintsLeft: game.hintsLeft,
    timeLeft: game.timeLeft, over: game.over, paused: game.paused,
    remaining: game.level.diffs.length - game.found.size,
  },
  save: () => ({ ...save }),
};
