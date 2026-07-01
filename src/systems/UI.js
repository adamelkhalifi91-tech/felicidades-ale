import { PAL, PAL_HEX } from './Palette.js';

export function makeButton(scene, x, y, label, onClick, opts = {}) {
  const w = opts.width || 240;
  const h = opts.height || 56;
  const color = opts.color || PAL.sun;
  const c = scene.add.container(x, y).setScrollFactor(0).setDepth(opts.depth || 1000);
  const bg = scene.add.graphics();
  const draw = (hover) => {
    bg.clear();
    bg.fillStyle(hover ? PAL.peach : color, 1);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    bg.lineStyle(3, 0x402612, 0.9);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
  };
  draw(false);
  const txt = scene.add.text(0, 0, label, {
    fontFamily: '"Caveat", cursive',
    fontSize: (opts.fontSize || 30) + 'px',
    color: PAL_HEX.shadow,
    fontStyle: 'bold'
  }).setOrigin(0.5);
  c.add([bg, txt]);
  const hit = scene.add.rectangle(0, 0, w, h, 0xffffff, 0).setInteractive({ useHandCursor: true });
  c.add(hit);
  hit.on('pointerover', () => draw(true));
  hit.on('pointerout', () => draw(false));
  hit.on('pointerdown', () => {
    scene.tweens.add({ targets: c, scale: 0.94, duration: 80, yoyo: true });
    onClick && onClick();
  });
  c.label = txt;
  return c;
}

export function showToast(scene, text, ms = 2200) {
  const { width } = scene.scale;
  const c = scene.add.container(width / 2, 70).setScrollFactor(0).setDepth(5000);
  const bg = scene.add.graphics();
  const t = scene.add.text(0, 0, text, {
    fontFamily: '"Quicksand", sans-serif',
    fontSize: '18px',
    color: '#fff5e0',
    align: 'center',
    wordWrap: { width: width * 0.8 }
  }).setOrigin(0.5);
  const w = Math.min(width * 0.86, Math.max(160, t.width + 40));
  const h = t.height + 22;
  bg.fillStyle(PAL.shadow, 0.9);
  bg.fillRoundedRect(-w / 2, -h / 2, w, h, 12);
  bg.lineStyle(2, PAL.sun, 0.8);
  bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 12);
  c.add([bg, t]);
  c.alpha = 0;
  scene.tweens.add({ targets: c, alpha: 1, y: 80, duration: 200 });
  scene.time.delayedCall(ms, () => {
    scene.tweens.add({ targets: c, alpha: 0, y: 60, duration: 250, onComplete: () => c.destroy() });
  });
}

export function fadeOut(scene, ms = 400) {
  return new Promise((resolve) => {
    scene.cameras.main.fadeOut(ms, 0, 0, 0);
    scene.cameras.main.once('camerafadeoutcomplete', resolve);
  });
}

export function fadeIn(scene, ms = 400) {
  return new Promise((resolve) => {
    scene.cameras.main.fadeIn(ms, 0, 0, 0);
    scene.cameras.main.once('camerafadeincomplete', resolve);
  });
}

export function makeHud(scene, chapter, memoryCount, total) {
  const { width } = scene.scale;
  const c = scene.add.container(0, 0).setScrollFactor(0).setDepth(2500);
  const bg = scene.add.graphics();
  bg.fillStyle(PAL.shadow, 0.85);
  bg.fillRoundedRect(8, 8, width - 16, 38, 12);
  bg.lineStyle(2, PAL.sun, 0.7);
  bg.strokeRoundedRect(8, 8, width - 16, 38, 12);
  const left = scene.add.text(22, 16, 'Cap. ' + chapter, {
    fontFamily: '"Caveat", cursive', fontSize: '22px', color: '#fde7b9', fontStyle: 'bold'
  });
  const right = scene.add.text(width - 22, 16, '📸 ' + memoryCount + '/' + total, {
    fontFamily: '"Caveat", cursive', fontSize: '22px', color: '#fde7b9', fontStyle: 'bold'
  }).setOrigin(1, 0);
  c.add([bg, left, right]);
  return { container: c, setRight: (s) => right.setText(s) };
}
