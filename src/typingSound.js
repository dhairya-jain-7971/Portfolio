// Synthesised mechanical-keyboard sound (no audio assets). Must be enabled from a user gesture.
// Each keystroke layers: switch click + case "thock" + bottom-out thud + key-release tick.
let ctx = null;
let noise = null;
let master = null;
let enabled = false;

function init() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  // 1s of white noise, sliced at random offsets for each hit
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 5;
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(comp).connect(ctx.destination);
}

export function setTypingSound(on) {
  enabled = on;
  if (on) {
    init();
    ctx?.resume();
    press(); // immediate feedback on toggle
  }
}

function env(g, t, peak, decay, attack = 0.001) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function noiseHit(t, { type, freq, q = 1, peak, decay, pan }) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const f = ctx.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain();
  env(g, t, peak, decay);
  const p = ctx.createStereoPanner();
  p.pan.value = pan;
  src.connect(f).connect(g).connect(p).connect(master);
  src.start(t, Math.random() * 0.8, decay + 0.05);
}

function tone(t, { type, f0, f1, peak, decay, pan }) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + decay);
  const g = ctx.createGain();
  env(g, t, peak, decay, 0.002);
  const p = ctx.createStereoPanner();
  p.pan.value = pan;
  o.connect(g).connect(p).connect(master);
  o.start(t);
  o.stop(t + decay + 0.05);
}

function press() {
  if (!ctx || ctx.state !== 'running') return;
  const t = ctx.currentTime + 0.005;
  const pan = (Math.random() - 0.5) * 0.35;
  const space = Math.random() < 0.08;                 // occasional spacebar: deeper, longer
  const v = 0.85 + Math.random() * 0.3;               // per-key variation
  const f0 = (space ? 105 : 175 + Math.random() * 55) * v;

  // 1. switch click: short, bright, narrow resonance
  noiseHit(t, { type: 'bandpass', freq: 3300 + Math.random() * 900, q: 5, peak: 0.55, decay: 0.012, pan });
  // 2. thock: pitch-dropping body resonance of case + plate
  tone(t + 0.002, { type: 'sine', f0, f1: f0 * 0.55, peak: space ? 0.95 : 0.8, decay: space ? 0.11 : 0.075, pan });
  tone(t + 0.002, { type: 'triangle', f0: f0 * 2.4, f1: f0 * 1.6, peak: 0.22, decay: 0.04, pan });
  // 3. bottom-out thud (keycap hitting the plate)
  noiseHit(t + 0.001, { type: 'lowpass', freq: space ? 700 : 1100, q: 0.7, peak: 0.5, decay: space ? 0.06 : 0.035, pan });
  // 4. release tick, a bit later and quieter
  const rel = t + 0.06 + Math.random() * 0.05;
  noiseHit(rel, { type: 'bandpass', freq: 4300 + Math.random() * 800, q: 4, peak: 0.16, decay: 0.01, pan });
  tone(rel, { type: 'sine', f0: f0 * 1.3, f1: f0, peak: 0.12, decay: 0.03, pan });
}

export function click() {
  if (enabled) press();
}
