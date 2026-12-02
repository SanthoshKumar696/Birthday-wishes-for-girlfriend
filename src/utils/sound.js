/**
 * Lightweight Web Audio synthesizer for playful keypad beeps,
 * error buzz, celebration chimes, and cake-tap melody.
 * Uses only built-in Web Audio APIs with zero external audio files.
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.1, type = 'sine', volume = 0.08, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const KEYPAD_FREQS = {
  '1': 523.25,
  '2': 587.33,
  '3': 659.25,
  '4': 698.46,
  '5': 783.99,
  '6': 880.0,
  '7': 987.77,
  '8': 1046.5,
  '9': 1174.66,
  '*': 440.0,
  '0': 493.88,
  '#': 622.25,
};

export function playKeySound(key, enabled = true) {
  if (!enabled) return;
  const freq = KEYPAD_FREQS[key] || 560;
  playTone(freq, 0.09, 'triangle', 0.07);
}

export function playErrorSound(enabled = true) {
  if (!enabled) return;
  playTone(220, 0.14, 'sawtooth', 0.06, 0);
  playTone(175, 0.18, 'sawtooth', 0.06, 0.12);
}

export function playUnlockChime(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => playTone(n, 0.22, 'sine', 0.08, idx * 0.08));
}

export function playPopSound(enabled = true) {
  if (!enabled) return;
  playTone(720, 0.06, 'sine', 0.07, 0);
  playTone(960, 0.08, 'triangle', 0.06, 0.04);
}

export function playBirthdayFanfare(enabled = true) {
  if (!enabled) return;
  // Cheerful Happy Birthday opening motif (C4 C4 D4 C4 F4 E4)
  const melody = [
    { f: 523.25, d: 0.16, t: 0 },
    { f: 523.25, d: 0.16, t: 0.18 },
    { f: 587.33, d: 0.28, t: 0.36 },
    { f: 523.25, d: 0.28, t: 0.66 },
    { f: 698.46, d: 0.28, t: 0.96 },
    { f: 659.25, d: 0.45, t: 1.26 },
  ];
  melody.forEach((note) => playTone(note.f, note.d, 'triangle', 0.08, note.t));
}
