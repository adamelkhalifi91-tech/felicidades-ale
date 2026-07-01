// Tiny WebAudio synth - generates the few sounds the game needs without any asset files.
let ctx = null;
let musicNode = null;
let musicGain = null;
let sfxGain = null;
let masterGain = null;
let started = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.9;
  masterGain.connect(ctx.destination);
  musicGain = ctx.createGain();
  musicGain.gain.value = 0.5;
  musicGain.connect(masterGain);
  sfxGain = ctx.createGain();
  sfxGain.gain.value = 0.6;
  sfxGain.connect(masterGain);
  return ctx;
}

export const Audio = {
  init() { ensure(); },
  unlock() {
    if (!ctx) ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    started = true;
  },
  setMusicVolume(v) { if (musicGain) musicGain.gain.value = v; },
  setSfxVolume(v) { if (sfxGain) sfxGain.gain.value = v; },

  // Camera click for memory capture
  camera() {
    if (!ensure() || !started) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(2200, t);
    o.frequency.exponentialRampToValueAtTime(800, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.2);
  },
  click(freq = 660) {
    if (!ensure() || !started) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.15, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.1);
  },
  success() {
    if (!ensure() || !started) return;
    const notes = [523, 659, 784, 1046];
    notes.forEach((f, i) => {
      const t = ctx.currentTime + i * 0.09;
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g); g.connect(sfxGain);
      o.start(t); o.stop(t + 0.3);
    });
  },
  fail() {
    if (!ensure() || !started) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t);
    o.frequency.exponentialRampToValueAtTime(140, t + 0.25);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.35);
  },
  step() {
    if (!ensure() || !started) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = 90 + Math.random() * 30;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.04, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.1);
  },

  // Gentle ambient pad - looped via oscillator detune
  startMusic(mood = 'warm') {
    if (!ensure() || !started) return;
    this.stopMusic();
    const root = mood === 'sad' ? 196 : 220; // A3
    const ratios = mood === 'sad' ? [1, 1.189, 1.498, 2] : [1, 1.25, 1.5, 2];
    const oscs = [];
    const g = ctx.createGain();
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2);
    g.connect(musicGain);
    for (const r of ratios) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = root * r;
      o.detune.value = (Math.random() - 0.5) * 8;
      o.connect(g);
      o.start();
      oscs.push(o);
    }
    musicNode = { oscs, g };
  },
  stopMusic() {
    if (!musicNode) return;
    const node = musicNode;
    musicNode = null;
    try {
      node.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => { node.oscs.forEach(o => { try { o.stop(); } catch {} }); }, 900);
    } catch (e) {}
  }
};
