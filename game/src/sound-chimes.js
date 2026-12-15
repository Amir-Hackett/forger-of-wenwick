// Sounds made in code with Web Audio: a rising chime per find (higher with the streak), a low
// thud for a miss, a soft ping for a hint and short phrases for a won or lost set.

let audio = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

/** Browsers start audio only after a gesture: call this from the first key or click. */
export function wakeAudio() {
  if (audio || typeof AudioContext === 'undefined') return;
  try {
    audio = new AudioContext();
  } catch {
    audio = null;
  }
}

function note(freq, start, length, type = 'triangle', gain = 0.12) {
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, audio.currentTime + start);
  amp.gain.linearRampToValueAtTime(gain, audio.currentTime + start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + length);
  osc.connect(amp).connect(audio.destination);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + length + 0.02);
}

export function playChime(kind, level = 1) {
  if (!audio || muted) return;
  if (kind === 'find') {
    const base = 523 * 2 ** ((Math.min(level, 5) - 1) / 6);
    note(base, 0, 0.18);
    note(base * 1.5, 0.07, 0.26);
  } else if (kind === 'miss') {
    note(140, 0, 0.22, 'sawtooth', 0.08);
  } else if (kind === 'hint') {
    note(880, 0, 0.3, 'sine', 0.08);
  } else if (kind === 'won') {
    [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.1, 0.35));
  } else if (kind === 'lost') {
    [392, 330, 262].forEach((f, i) => note(f, i * 0.14, 0.4, 'sine'));
  }
}
