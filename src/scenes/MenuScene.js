import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { MENU } from '../data/script.js';
import { Save } from '../systems/Save.js';
import { makeButton, showToast } from '../systems/UI.js';
import { Audio } from '../systems/Audio.js';
import { resolveTextureKey } from '../systems/Photos.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create() {
    const { width, height } = this.scale;
    warmBackground(this, PAL.sun, PAL.cream);

    // Album look
    const albumW = Math.min(520, width * 0.85);
    const albumH = Math.min(620, height * 0.85);
    const cx = width / 2;
    const cy = height / 2;
    const g = this.add.graphics();
    g.fillStyle(PAL.earth, 1);
    g.fillRoundedRect(cx - albumW / 2 - 12, cy - albumH / 2 - 12, albumW + 24, albumH + 24, 24);
    g.fillStyle(PAL.paper, 1);
    g.fillRoundedRect(cx - albumW / 2, cy - albumH / 2, albumW, albumH, 18);
    g.lineStyle(3, PAL.shadow, 0.6);
    g.strokeRoundedRect(cx - albumW / 2, cy - albumH / 2, albumW, albumH, 18);
    // Spine
    g.fillStyle(PAL.shadow, 0.2);
    g.fillRect(cx - 2, cy - albumH / 2 + 10, 4, albumH - 20);

    // Title - we keep the literal game title (not from GDD body, but title is OK)
    this.add.text(cx, cy - albumH / 2 + 60, 'Nuestra historia', {
      fontFamily: '"Caveat", cursive', fontSize: '54px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    this.add.text(cx, cy - albumH / 2 + 110, 'Un viaje por los recuerdos', {
      fontFamily: '"Caveat", cursive', fontSize: '24px',
      color: PAL_HEX.shadow
    }).setOrigin(0.5);

    // photos collage decoration - use real photos if available
    this._addPhoto(cx - 130, cy - 80, -8, 'primer-dia');
    this._addPhoto(cx + 130, cy - 80, 12, 'pase-lo-que-pase');
    this._addPhoto(cx, cy - 30, -4, 'siempre-juntas');

    const state = Save.load();

    const baseY = cy + 50;
    const gap = 64;
    MENU.options.forEach((label, i) => {
      const disabled = (label === 'Continuar' && !state.hasSave);
      const btn = makeButton(this, cx, baseY + i * gap, label, () => {
        Audio.unlock();
        Audio.click();
        switch (label) {
          case 'Continuar': {
            if (!state.hasSave) return;
            if (state.finished) {
              this.scene.start('Loading', { next: 'Ending', payload: {} });
            } else {
              this.scene.start('Loading', { next: 'Chapter', payload: { id: state.chapter } });
            }
            break;
          }
          case 'Nuevo juego': {
            if (state.hasSave) {
              this._confirmReset(() => {
                Save.reset();
                this.scene.start('Intro');
              });
            } else {
              this.scene.start('Intro');
            }
            break;
          }
          case 'Álbum':
            this.scene.start('Album', { from: 'Menu' });
            break;
          case 'Configuración':
            this.scene.start('Settings', { from: 'Menu' });
            break;
          case 'Salir':
            showToast(this, 'Pulsa la X de la pestaña para salir. Tu progreso queda guardado.');
            break;
        }
      }, { width: 320, color: disabled ? PAL.earth : PAL.sun });
      if (disabled) btn.label.setAlpha(0.55);
    });
  }

  _addPhoto(x, y, angle, photoKey) {
    const c = this.add.container(x, y).setAngle(angle);
    // Card bg first
    const g = this.add.graphics();
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(-50, -34, 100, 78, 6);
    g.lineStyle(2, PAL.shadow, 0.7);
    g.strokeRoundedRect(-50, -34, 100, 78, 6);
    c.add(g);
    // Photo (real if available, otherwise procedural sky/sun/mountain)
    const pw = 88, ph = 50;
    const px = -44, py = -28;
    const key = photoKey ? resolveTextureKey(this, photoKey) : null;
    if (key) {
      const img = this.add.image(px + pw / 2, py + ph / 2, key);
      const s = Math.max(pw / img.width, ph / img.height);
      img.setScale(s);
      img.setCrop((img.width - pw / s) / 2, (img.height - ph / s) / 2, pw / s, ph / s);
      c.add(img);
      const frame = this.add.graphics();
      frame.lineStyle(1, PAL.shadow, 0.4);
      frame.strokeRect(px, py, pw, ph);
      c.add(frame);
    } else {
      const fb = this.add.graphics();
      fb.fillStyle(PAL.sky, 1);
      fb.fillRect(px, py, pw, ph);
      fb.fillStyle(PAL.sun, 1);
      fb.fillCircle(20, -14, 6);
      fb.fillStyle(PAL.leaf, 1);
      fb.fillTriangle(px, py + ph - 6, px + pw, py + ph - 6, 0, -2);
      c.add(fb);
    }
    return c;
  }

  _confirmReset(onYes) {
    const { width, height } = this.scale;
    const veil = this.add.rectangle(0, 0, width, height, 0x000000, 0.6).setOrigin(0).setDepth(4000)
      .setInteractive();
    const card = this.add.container(width / 2, height / 2).setDepth(4001);
    const g = this.add.graphics();
    g.fillStyle(PAL.paper, 1);
    g.fillRoundedRect(-220, -120, 440, 240, 16);
    g.lineStyle(3, PAL.shadow, 0.7);
    g.strokeRoundedRect(-220, -120, 440, 240, 16);
    const t = this.add.text(0, -50, 'Empezar un juego nuevo\nborrará tu partida guardada.', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '18px', color: PAL_HEX.shadow, align: 'center'
    }).setOrigin(0.5);
    card.add([g, t]);
    const yes = makeButton(this, -100, 50, 'Sí, empezar', () => { veil.destroy(); card.destroy(); onYes(); }, { width: 170, height: 48 });
    const no = makeButton(this, 100, 50, 'No', () => { veil.destroy(); card.destroy(); }, { width: 130, height: 48, color: PAL.coral });
    card.add([yes, no]);
  }
}
