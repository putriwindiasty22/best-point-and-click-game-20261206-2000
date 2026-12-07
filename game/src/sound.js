// Small sounds, synthesized with the Web Audio API — no audio files, no network.
// The context is created on the first user gesture (browsers block sound before one),
// and every call is guarded, so a silent browser simply stays silent.

let audioContext = null;

/** Create (or reuse) the audio context, only after a user gesture has happened. */
function context() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  } catch {
    return null;
  }
  return audioContext;
}

/** Call once from a click or keypress so later sounds are allowed to play. */
export function unlockSound() {
  const ac = context();
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}

/** One short oscillator blip: frequency, length and shape pick the feeling. */
function blip(frequency, seconds, type, gainValue) {
  if (document.hidden) return;
  const ac = context();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(gainValue, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + seconds);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + seconds);
  } catch {
    // Sound is garnish: a failure here must never break the game.
  }
}

/** Play the named game sound: a click, a found item, a lock opening, a chat, a win. */
export function playSound(name) {
  if (name === 'pickup') {
    blip(660, 0.12, 'sine', 0.12);
    window.setTimeout(() => blip(880, 0.16, 'sine', 0.12), 90);
  } else if (name === 'unlock') {
    blip(220, 0.1, 'square', 0.06);
    window.setTimeout(() => blip(440, 0.14, 'square', 0.06), 100);
  } else if (name === 'talk') {
    blip(520, 0.08, 'triangle', 0.08);
  } else if (name === 'success') {
    blip(523, 0.14, 'sine', 0.12);
    window.setTimeout(() => blip(659, 0.14, 'sine', 0.12), 120);
    window.setTimeout(() => blip(784, 0.22, 'sine', 0.12), 240);
  } else {
    blip(440, 0.06, 'sine', 0.06);
  }
}
