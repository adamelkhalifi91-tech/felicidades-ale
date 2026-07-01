import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { Save } from '../systems/Save.js';
import { makeButton } from '../systems/UI.js';
import { CHAPTERS } from '../data/script.js';
import { keyForMemoryTitle, resolveTextureKey } from '../systems/Photos.js';

export default class AlbumScene extends Phaser.Scene {
  constructor() { super('Album'); }
  init(data) { this.from = (data && data.from) || 'Menu'; }

  create() {
    const { width, height } = this.scale;
    warmBackground(this, PAL.sun, PAL.cream);
    const state = Save.load();

    this.add.text(width / 2, 50, 'Álbum de recuerdos', {
      fontFamily: '"Caveat", cursive', fontSize: '48px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);

    const allMems = CHAPTERS.slice(0, 9).map(ch => ch.memory);
    // Chapter 10 has no separate memory; the 5 unlocked photos in CH10 are listed in EndingScene.
    const have = state.memories || [];

    const cols = width < 700 ? 1 : (width < 1000 ? 2 : 3);
    const cardW = Math.min(360, (width - 80) / cols - 16);
    const cardH = 150;
    const startX = (width - (cols * cardW + (cols - 1) * 16)) / 2 + cardW / 2;
    const startY = 170;

    allMems.forEach((m, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * (cardW + 16);
      const y = startY + row * (cardH + 18);
      const unlocked = have.find(h => h.title === m.title);
      this._card(x, y, cardW, cardH, m, !!unlocked, i + 1);
    });

    makeButton(this, width / 2, height - 50, 'Volver', () => {
      if (this.from === 'Chapter' && this.scene.isPaused('Chapter')) {
        this.scene.stop();
        this.scene.resume('Chapter');
      } else {
        this.scene.start(this.from);
      }
    }, { width: 200 });
  }

  _card(x, y, w, h, mem, unlocked, num) {
    const c = this.add.container(x, y);
    // Card background
    const g = this.add.graphics();
    g.fillStyle(unlocked ? 0xffffff : 0xd9c9a8, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    g.lineStyle(3, PAL.shadow, 0.6);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
    c.add(g);

    // Polaroid photo area (top half), drawn ON TOP of card bg
    const photoH = 78;
    if (unlocked) {
      const key = resolveTextureKey(this, keyForMemoryTitle(mem.title));
      const pw = w - 24;
      const px = -w / 2 + 12;
      const py = -h / 2 + 12;
      if (key) {
        const img = this.add.image(px + pw / 2, py + photoH / 2, key);
        const sx = pw / img.width;
        const sy = photoH / img.height;
        const s = Math.max(sx, sy);
        img.setScale(s);
        img.setCrop(
          (img.width - pw / s) / 2,
          (img.height - photoH / s) / 2,
          pw / s,
          photoH / s
        );
        c.add(img);
        const frame = this.add.graphics();
        frame.lineStyle(2, PAL.shadow, 0.5);
        frame.strokeRect(px, py, pw, photoH);
        c.add(frame);
      } else {
        const photo = this.add.graphics();
        photo.fillStyle(PAL.sky, 1);
        photo.fillRect(px, py, pw, photoH);
        photo.fillStyle(PAL.sun, 1);
        photo.fillCircle(w / 2 - 30, -h / 2 + 28, 10);
        photo.fillStyle(PAL.leaf, 1);
        photo.fillTriangle(px, py + photoH, px + pw, py + photoH, 0, -h / 2 + 30);
        photo.lineStyle(2, PAL.shadow, 0.5);
        photo.strokeRect(px, py, pw, photoH);
        c.add(photo);
      }
    } else {
      const lock = this.add.text(0, -h / 4, '?', {
        fontFamily: '"Caveat", cursive', fontSize: '54px', color: '#3b2412', fontStyle: 'bold'
      }).setOrigin(0.5);
      c.add(lock);
    }
    const titleTxt = unlocked ? mem.title : 'Recuerdo bloqueado';
    const title = this.add.text(0, h / 2 - 40, titleTxt, {
      fontFamily: '"Caveat", cursive', fontSize: '20px',
      color: PAL_HEX.shadow, fontStyle: 'bold', align: 'center',
      wordWrap: { width: w - 24 }
    }).setOrigin(0.5);
    const date = this.add.text(0, h / 2 - 18, unlocked ? mem.date : '—', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '12px',
      color: PAL_HEX.shadow
    }).setOrigin(0.5);
    const tag = this.add.text(-w / 2 + 10, -h / 2 + 6, num + '/10', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '11px', color: PAL_HEX.shadow
    });
    c.add([title, date, tag]);

    if (unlocked) {
      const hit = this.add.rectangle(0, 0, w, h, 0xffffff, 0).setInteractive({ useHandCursor: true });
      c.add(hit);
      hit.on('pointerdown', () => this._open(mem));
    }
  }

  _open(mem) {
    const { width, height } = this.scale;
    const veil = this.add.rectangle(0, 0, width, height, 0x000000, 0.6).setOrigin(0).setDepth(5000)
      .setInteractive();
    const w = Math.min(520, width * 0.9);
    const h = Math.min(520, height * 0.85);
    const card = this.add.container(width / 2, height / 2).setDepth(5001);
    const g = this.add.graphics();
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    g.lineStyle(3, PAL.shadow, 0.7);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
    const pw = w - 48, ph = 220;
    const px = -w / 2 + 24, py = -h / 2 + 24;
    const key = resolveTextureKey(this, keyForMemoryTitle(mem.title));
    if (key) {
      const img = this.add.image(px + pw / 2, py + ph / 2, key);
      const s = Math.max(pw / img.width, ph / img.height);
      img.setScale(s);
      img.setCrop(
        (img.width - pw / s) / 2,
        (img.height - ph / s) / 2,
        pw / s,
        ph / s
      );
      card.add(img);
      const frame = this.add.graphics();
      frame.lineStyle(2, PAL.shadow, 0.5);
      frame.strokeRect(px, py, pw, ph);
      card.add(frame);
    }
    const photo = this.add.graphics();
    if (!key) {
      photo.fillStyle(PAL.sky, 1);
      photo.fillRect(px, py, pw, ph);
      photo.fillStyle(PAL.sun, 1);
      photo.fillCircle(w / 2 - 80, -h / 2 + 70, 24);
      photo.fillStyle(PAL.leaf, 1);
      photo.fillRect(px, py + ph - 44, pw, 44);
    }
    const title = this.add.text(0, -h / 2 + 270, mem.title, {
      fontFamily: '"Caveat", cursive', fontSize: '36px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    const date = this.add.text(0, -h / 2 + 308, mem.date, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '16px',
      color: PAL_HEX.shadow
    }).setOrigin(0.5);
    const desc = this.add.text(0, -h / 2 + 350, mem.desc, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '16px',
      color: PAL_HEX.shadow, align: 'center', wordWrap: { width: w - 60 }, lineSpacing: 4
    }).setOrigin(0.5, 0);
    const close = makeButton(this, 0, h / 2 - 40, 'Cerrar', () => {
      veil.destroy(); card.destroy();
    }, { width: 180, height: 44 });
    card.add([g, photo, title, date, desc, close]);
    veil.on('pointerdown', () => { veil.destroy(); card.destroy(); });
  }
}
