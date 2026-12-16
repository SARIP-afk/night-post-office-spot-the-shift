// Tiny WebAudio synth: every sound is made on the spot, no audio files to load.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureContext();
}

export function soundEnabled() {
  return enabled;
}

// A find chimes higher as the streak grows, so a hot run literally sings.
export function playFind(streak) {
  const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.14);
  tone(base * 2, 0.14, 0.5, 'triangle', 0.1);
}

export function playMiss() {
  tone(146.83, 0, 0.28, 'triangle', 0.16);
  tone(110, 0.05, 0.34, 'sine', 0.14);
}

export function playHint() {
  tone(880, 0, 0.3, 'sine', 0.1);
  tone(1174.66, 0.1, 0.42, 'sine', 0.1);
  tone(1567.98, 0.2, 0.5, 'triangle', 0.07);
}

export function playTick() {
  tone(1046.5, 0, 0.09, 'square', 0.045);
}

export function playComplete(perfect) {
  const notes = perfect ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.55, 'triangle', 0.16));
  tone(261.63, 0, 0.9, 'sine', 0.08);
}

export function playTimeUp() {
  tone(392, 0, 0.4, 'triangle', 0.15);
  tone(329.63, 0.22, 0.45, 'triangle', 0.15);
  tone(261.63, 0.44, 0.7, 'triangle', 0.15);
}

export function playClick() {
  tone(659.25, 0, 0.12, 'triangle', 0.08);
}
