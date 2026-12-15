// audio.js — tiny WebAudio synth: chimes for finds, a thud for misses,
// a little arpeggio for clearing a scene. No audio files, works offline.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.16, when = 0, slideTo = null) {
  if (muted || !ensure()) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sfx = {
  unlock() { ensure(); },
  find(combo = 1) {
    const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
    tone(base, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.3, 'sine', 0.14, 0.06);
    tone(base * 2, 0.36, 'triangle', 0.1, 0.12);
  },
  miss() { tone(150, 0.24, 'square', 0.07, 0, 90); },
  hint() { tone(880, 0.18, 'triangle', 0.12); tone(1174, 0.26, 'triangle', 0.12, 0.1); },
  tick() { tone(1046, 0.07, 'sine', 0.06); },
  clear() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.42, 'triangle', 0.15, i * 0.11));
  },
  fail() { tone(392, 0.4, 'triangle', 0.13); tone(311, 0.55, 'triangle', 0.13, 0.22); },
  click() { tone(740, 0.08, 'triangle', 0.08); },
  setMuted(m) { muted = m; },
  get muted() { return muted; },
};
