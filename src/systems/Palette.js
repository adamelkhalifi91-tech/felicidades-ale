// Paleta calida tipo Pixar.
export const PAL = {
  cream:   0xfff1d4,
  sun:     0xffd479,
  peach:   0xffa872,
  coral:   0xf68b6d,
  rose:    0xe97884,
  sky:     0xa9d6e5,
  sea:     0x61a5c2,
  deep:    0x3d5a80,
  leaf:    0x88c057,
  forest:  0x5c8d50,
  earth:   0xb98a5c,
  warmBg:  0xfde7b9,
  shadow:  0x2a1a0e,
  ink:     0x3b2412,
  paper:   0xfff8e6,
  marwa:   0xffc680,  // skin highlight
  ale:     0xffd3a6,
  hair1:   0x3c2a1e,  // dark brown - Alejandra
  hair2:   0x1a120b,  // black - Marwa
  shirtA:  0xff9aa2,  // pink shirt - Alejandra
  shirtM:  0xa5d8ff,  // blue shirt - Marwa
  spark:   0xffe680
};

export const PAL_HEX = {};
for (const k of Object.keys(PAL)) PAL_HEX[k] = '#' + PAL[k].toString(16).padStart(6, '0');

export function warmBackground(scene, top = PAL.sun, bottom = PAL.cream) {
  const { width, height } = scene.scale;
  const bg = scene.add.graphics();
  // gradient via stacked strips
  const steps = 24;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const c = mixColor(top, bottom, t);
    bg.fillStyle(c, 1);
    bg.fillRect(0, (height / steps) * i, width, height / steps + 1);
  }
  bg.setDepth(-1000);
  return bg;
}

export function mixColor(a, b, t) {
  const ar = (a >> 16) & 0xff, ag = (a >> 8) & 0xff, ab = a & 0xff;
  const br = (b >> 16) & 0xff, bg = (b >> 8) & 0xff, bb = b & 0xff;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return (r << 16) | (g << 8) | bl;
}
