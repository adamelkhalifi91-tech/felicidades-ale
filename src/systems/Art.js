import { PAL } from './Palette.js';

// Build a top-down character sprite as a Container so it can move/animate.
// Pixar-warm style: round head, slight shadow, soft outline.
export function makeCharacter(scene, x, y, opts = {}) {
  const skin = opts.skin || PAL.ale;
  const hair = opts.hair || PAL.hair1;
  const shirt = opts.shirt || PAL.shirtA;
  const name = opts.name || '';

  const c = scene.add.container(x, y);
  const shadow = scene.add.ellipse(0, 14, 32, 10, 0x000000, 0.25);
  const body = scene.add.ellipse(0, 4, 28, 22, shirt);
  body.setStrokeStyle(2, 0x402612, 0.4);
  const head = scene.add.circle(0, -10, 13, skin);
  head.setStrokeStyle(2, 0x402612, 0.4);
  const hairBack = scene.add.ellipse(0, -8, 26, 22, hair);
  const hairFront = scene.add.ellipse(0, -16, 24, 12, hair);
  // simple face
  const eyeL = scene.add.circle(-4, -10, 1.8, 0x2a1a0e);
  const eyeR = scene.add.circle(4, -10, 1.8, 0x2a1a0e);
  const mouth = scene.add.rectangle(0, -5, 6, 1.5, 0x6b2b18);

  // name label
  const label = scene.add.text(0, -30, name, {
    fontFamily: '"Caveat", cursive',
    fontSize: '18px',
    color: '#3b2412',
    fontStyle: 'bold'
  }).setOrigin(0.5, 1);

  c.add([shadow, hairBack, body, head, hairFront, eyeL, eyeR, mouth, label]);
  c.setSize(28, 28);
  c.body = body; c.head = head; c.hairFront = hairFront;
  c.label = label;
  c.bobTimer = 0;
  c.bob = (dt, moving) => {
    c.bobTimer += dt;
    if (moving) {
      head.y = -10 + Math.sin(c.bobTimer * 0.02) * 1.5;
      hairFront.y = -16 + Math.sin(c.bobTimer * 0.02) * 1.5;
      body.scaleY = 1 + Math.sin(c.bobTimer * 0.02) * 0.04;
    } else {
      head.y = -10; hairFront.y = -16; body.scaleY = 1;
    }
  };
  return c;
}

// Draws a top-down "room" floor with warm tile pattern
export function drawRoom(scene, x, y, w, h, baseColor = PAL.cream, accentColor = PAL.sun) {
  const g = scene.add.graphics();
  g.fillStyle(baseColor, 1);
  g.fillRoundedRect(x, y, w, h, 24);
  // soft accent grid
  g.lineStyle(1, accentColor, 0.35);
  const step = 64;
  for (let i = step; i < w; i += step) {
    g.lineBetween(x + i, y + 6, x + i, y + h - 6);
  }
  for (let j = step; j < h; j += step) {
    g.lineBetween(x + 6, y + j, x + w - 6, y + j);
  }
  g.lineStyle(4, 0x402612, 0.6);
  g.strokeRoundedRect(x, y, w, h, 24);
  return g;
}

export function makeTree(scene, x, y, scale = 1) {
  const c = scene.add.container(x, y);
  const shadow = scene.add.ellipse(0, 16 * scale, 50 * scale, 14 * scale, 0x000000, 0.2);
  const trunk = scene.add.rectangle(0, 0, 10 * scale, 22 * scale, PAL.earth);
  const leaves1 = scene.add.circle(0, -16 * scale, 22 * scale, PAL.forest);
  const leaves2 = scene.add.circle(-10 * scale, -20 * scale, 16 * scale, PAL.leaf);
  const leaves3 = scene.add.circle(10 * scale, -20 * scale, 16 * scale, PAL.leaf);
  c.add([shadow, trunk, leaves1, leaves2, leaves3]);
  return c;
}

export function makeProp(scene, x, y, type, label) {
  const c = scene.add.container(x, y);
  const shadow = scene.add.ellipse(0, 18, 40, 10, 0x000000, 0.2);
  let main;
  switch (type) {
    case 'mesa':
      main = scene.add.rectangle(0, 0, 60, 36, PAL.earth);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'silla':
      main = scene.add.rectangle(0, 0, 24, 24, PAL.peach);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'libro':
      main = scene.add.rectangle(0, 0, 26, 18, PAL.coral);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'estanteria':
      main = scene.add.rectangle(0, 0, 80, 50, PAL.earth);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'ventana':
      main = scene.add.rectangle(0, 0, 70, 50, PAL.sky);
      main.setStrokeStyle(3, PAL.shadow);
      break;
    case 'cama':
      main = scene.add.rectangle(0, 0, 80, 50, PAL.rose);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'banco':
      main = scene.add.rectangle(0, 0, 80, 24, PAL.earth);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'caja':
      main = scene.add.rectangle(0, 0, 36, 36, PAL.earth);
      main.setStrokeStyle(2, 0x3a2412);
      break;
    case 'taquilla':
      main = scene.add.rectangle(0, 0, 28, 56, PAL.sea);
      main.setStrokeStyle(2, PAL.shadow);
      break;
    default:
      main = scene.add.rectangle(0, 0, 36, 36, PAL.coral);
      main.setStrokeStyle(2, 0x3a2412);
  }
  c.add([shadow, main]);
  if (label) {
    const t = scene.add.text(0, -28, label, {
      fontFamily: '"Caveat", cursive', fontSize: '18px',
      color: '#3b2412', fontStyle: 'bold'
    }).setOrigin(0.5);
    c.add(t);
  }
  return c;
}

export function sparkle(scene, x, y, color = PAL.spark) {
  const s = scene.add.star(x, y, 5, 6, 12, color);
  s.setStrokeStyle(2, 0xfff8e6);
  scene.tweens.add({
    targets: s,
    angle: 360,
    duration: 3500,
    repeat: -1
  });
  scene.tweens.add({
    targets: s,
    scale: { from: 0.85, to: 1.15 },
    duration: 700,
    yoyo: true,
    repeat: -1
  });
  return s;
}
