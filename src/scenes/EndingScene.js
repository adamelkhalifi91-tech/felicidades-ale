import { PAL, PAL_HEX } from '../systems/Palette.js';
import { CH10, CHAPTERS } from '../data/script.js';
import { Audio } from '../systems/Audio.js';
import { Save } from '../systems/Save.js';
import { makeButton } from '../systems/UI.js';
import { keyForMemoryTitle, keyForFinalPhoto, resolveTextureKey } from '../systems/Photos.js';

// Final scene: white screen, slow text reveal of the literal mensaje final,
// then auto gallery of all the chapter memories + the 5 final photos,
// closing with the literal FIN frase.
export default class EndingScene extends Phaser.Scene {
  constructor() { super('Ending'); }

  create() {
    const { width, height } = this.scale;
    Audio.startMusic('warm');
    // White background
    this.cameras.main.setBackgroundColor('#ffffff');
    this.add.rectangle(0, 0, width, height, 0xffffff).setOrigin(0);

    // Floating photos forming an album opening
    this._floatPhotos();

    // Mensaje final
    this.time.delayedCall(1800, () => this._showMensajeFinal());
  }

  _floatPhotos() {
    const { width, height } = this.scale;
    const state = Save.load();
    const all = [
      ...CHAPTERS.slice(0, 9).map(c => c.memory.title),
      ...(state.finalPhotos || CH10.fotosFinal)
    ];
    all.forEach((title, i) => {
      const x = 60 + Math.random() * (width - 120);
      const y = 60 + Math.random() * (height - 120);
      const ang = (Math.random() - 0.5) * 20;
      const c = this._photoCard(x, y, title, 0.9);
      c.setAngle(ang);
      c.setAlpha(0);
      this.tweens.add({ targets: c, alpha: 1, duration: 800, delay: i * 80 });
      this.tweens.add({ targets: c, y: y - 8, duration: 2000 + Math.random() * 800, yoyo: true, repeat: -1 });
    });
  }

  _photoCard(x, y, title, scale = 1) {
    const c = this.add.container(x, y);
    const w = 110, h = 130;
    const g = this.add.graphics();
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 6);
    g.lineStyle(2, PAL.shadow, 0.6);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 6);
    c.add(g);
    // Try final photo key first (chapter 10 photos have same names as some memories),
    // then fall back to memory-title key.
    const key = resolveTextureKey(this, keyForFinalPhoto(title)) || resolveTextureKey(this, keyForMemoryTitle(title));
    const px = -w / 2 + 6, py = -h / 2 + 6, pw = w - 12, ph = h - 36;
    if (key) {
      const img = this.add.image(px + pw / 2, py + ph / 2, key);
      const s = Math.max(pw / img.width, ph / img.height);
      img.setScale(s);
      img.setCrop((img.width - pw / s) / 2, (img.height - ph / s) / 2, pw / s, ph / s);
      c.add(img);
    } else {
      const fb = this.add.graphics();
      fb.fillStyle(PAL.sky, 1);
      fb.fillRect(px, py, pw, ph);
      fb.fillStyle(PAL.sun, 1);
      fb.fillCircle(w / 2 - 18, -h / 2 + 22, 8);
      fb.fillStyle(PAL.leaf, 1);
      fb.fillTriangle(px, py + ph, px + pw, py + ph, 0, -10);
      c.add(fb);
    }
    const lbl = this.add.text(0, h / 2 - 16, title, {
      fontFamily: '"Caveat", cursive', fontSize: '12px', color: PAL_HEX.shadow,
      fontStyle: 'bold', align: 'center', wordWrap: { width: w - 12 }
    }).setOrigin(0.5);
    c.add(lbl);
    c.setScale(scale);
    return c;
  }

  _showMensajeFinal() {
    const { width, height } = this.scale;
    // Slight white veil to dim the photos behind the letter
    const veil = this.add.rectangle(0, 0, width, height, 0xffffff, 0.78).setOrigin(0).setDepth(100);

    const container = this.add.container(width / 2, height / 2).setDepth(200);
    const lines = CH10.mensajeFinal;
    let y = -((lines.length * 36) / 2);
    const textObjects = lines.map((line, i) => {
      const t = this.add.text(0, y + i * 36, '', {
        fontFamily: '"Caveat", cursive', fontSize: '24px',
        color: PAL_HEX.shadow, fontStyle: 'bold', align: 'center',
        wordWrap: { width: width * 0.85 }
      }).setOrigin(0.5);
      container.add(t);
      return { obj: t, text: line };
    });

    const typeLine = (idx) => new Promise(resolve => {
      if (idx >= textObjects.length) return resolve();
      const { obj, text } = textObjects[idx];
      let i = 0;
      const ev = this.time.addEvent({
        delay: 38, loop: true, callback: () => {
          i++;
          obj.setText(text.substring(0, i));
          if (i >= text.length) {
            ev.remove();
            this.time.delayedCall(420, resolve);
          }
        }
      });
    });

    (async () => {
      for (let i = 0; i < textObjects.length; i++) {
        await typeLine(i);
      }
      // Pause, then gallery
      this.time.delayedCall(2200, () => {
        this.tweens.add({
          targets: container, alpha: 0, duration: 800, onComplete: () => container.destroy()
        });
        this.tweens.add({
          targets: veil, alpha: 0, duration: 800, onComplete: () => { veil.destroy(); this._galleryAuto(); }
        });
      });
    })();
  }

  _galleryAuto() {
    const { width, height } = this.scale;
    const state = Save.load();
    // Sequence of cards
    const memoryCards = CHAPTERS.slice(0, 9).map(c => c.memory.title);
    const finalCards = state.finalPhotos && state.finalPhotos.length ? state.finalPhotos : CH10.fotosFinal;
    const titles = [...memoryCards, ...finalCards];
    const idxRef = { i: 0 };

    const display = this.add.container(width / 2, height / 2).setDepth(50);
    const showNext = () => {
      display.removeAll(true);
      if (idxRef.i >= titles.length) { return this._showFin(); }
      const t = titles[idxRef.i++];
      const card = this._photoCard(0, 0, t, 2.2);
      display.add(card);
      card.setAlpha(0);
      this.tweens.add({ targets: card, alpha: 1, scale: 2.4, duration: 600 });
      this.time.delayedCall(2200, () => {
        this.tweens.add({ targets: card, alpha: 0, duration: 500, onComplete: showNext });
      });
    };
    showNext();
  }

  _showFin() {
    const { width, height } = this.scale;
    const fin = this.add.text(width / 2, height / 2, CH10.finFrase, {
      fontFamily: '"Caveat", cursive', fontSize: '38px',
      color: PAL_HEX.shadow, fontStyle: 'bold', align: 'center',
      wordWrap: { width: width * 0.85 }
    }).setOrigin(0.5).setAlpha(0).setDepth(200);
    this.tweens.add({ targets: fin, alpha: 1, duration: 1400 });
    this.time.delayedCall(3500, () => {
      const home = makeButton(this, width / 2, height - 70, 'Volver al menú', () => {
        Audio.stopMusic();
        this.scene.start('Menu');
      }, { width: 240 });
      home.setAlpha(0).setDepth(200);
      this.tweens.add({ targets: home, alpha: 1, duration: 600 });
    });
  }
}
