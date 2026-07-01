import { PAL, PAL_HEX } from './Palette.js';
import { Audio } from './Audio.js';

// Dialogue box - bottom of screen, name + literal text, advance with click/tap/E/Space.
export class Dialogue {
  constructor(scene) {
    this.scene = scene;
    this.queue = [];
    this.active = false;
    this.onDone = null;
    this.typing = false;
    this.full = '';
    this.idx = 0;
    this._build();
  }

  _build() {
    const { width, height } = this.scene.scale;
    this.container = this.scene.add.container(0, 0).setDepth(2000).setScrollFactor(0).setVisible(false);
    const boxH = Math.max(150, Math.min(220, height * 0.26));
    const margin = 14;
    const y = height - boxH - margin;
    const bg = this.scene.add.graphics();
    bg.fillStyle(0x2a1a0e, 0.92);
    bg.fillRoundedRect(margin, y, width - margin * 2, boxH, 18);
    bg.lineStyle(3, PAL.sun, 0.9);
    bg.strokeRoundedRect(margin, y, width - margin * 2, boxH, 18);

    const nameBg = this.scene.add.graphics();
    nameBg.fillStyle(PAL.sun, 1);
    nameBg.fillRoundedRect(margin + 16, y - 18, 220, 36, 10);

    this.nameText = this.scene.add.text(margin + 26, y - 12, '', {
      fontFamily: '"Caveat", cursive',
      fontSize: '26px',
      color: PAL_HEX.shadow,
      fontStyle: 'bold'
    }).setOrigin(0, 0);

    this.bodyText = this.scene.add.text(margin + 30, y + 28, '', {
      fontFamily: '"Quicksand", sans-serif',
      fontSize: '20px',
      color: '#fff5e0',
      wordWrap: { width: width - margin * 2 - 60 },
      lineSpacing: 6
    });

    this.hint = this.scene.add.text(width - margin - 24, y + boxH - 30, '▼ continuar', {
      fontFamily: '"Quicksand", sans-serif',
      fontSize: '14px',
      color: '#ffd479'
    }).setOrigin(1, 0.5);

    this.scene.tweens.add({
      targets: this.hint,
      alpha: { from: 0.4, to: 1 },
      duration: 700,
      yoyo: true,
      repeat: -1
    });

    this.container.add([bg, nameBg, this.nameText, this.bodyText, this.hint]);
    this._boxH = boxH;
    this._y = y;

    // Input
    const keys = this.scene.input.keyboard;
    this.scene.input.on('pointerdown', this._advance, this);
    if (keys) {
      keys.on('keydown-E', this._advance, this);
      keys.on('keydown-SPACE', this._advance, this);
      keys.on('keydown-ENTER', this._advance, this);
    }
  }

  show(lines, cb) {
    if (!Array.isArray(lines)) lines = [lines];
    this.queue = lines.slice();
    this.onDone = cb || null;
    this.active = true;
    this.container.setVisible(true);
    this._next();
  }

  _next() {
    if (this.queue.length === 0) {
      this.active = false;
      this.container.setVisible(false);
      const cb = this.onDone;
      this.onDone = null;
      if (cb) cb();
      return;
    }
    const line = this.queue.shift();
    this.nameText.setText(line.speaker || '');
    this.full = line.text || '';
    this.bodyText.setText('');
    this.idx = 0;
    this.typing = true;
    this._typeTimer && this._typeTimer.remove(false);
    this._typeTimer = this.scene.time.addEvent({
      delay: 22,
      loop: true,
      callback: () => {
        this.idx++;
        this.bodyText.setText(this.full.substring(0, this.idx));
        if (this.idx % 3 === 0) Audio.click(880 + Math.random() * 80);
        if (this.idx >= this.full.length) {
          this.typing = false;
          this._typeTimer.remove(false);
          this._typeTimer = null;
        }
      }
    });
  }

  _advance() {
    if (!this.active) return;
    if (this.typing) {
      this.typing = false;
      if (this._typeTimer) { this._typeTimer.remove(false); this._typeTimer = null; }
      this.bodyText.setText(this.full);
      this.idx = this.full.length;
      return;
    }
    this._next();
  }

  destroy() {
    this.scene.input.off('pointerdown', this._advance, this);
    const keys = this.scene.input.keyboard;
    if (keys) {
      keys.off('keydown-E', this._advance, this);
      keys.off('keydown-SPACE', this._advance, this);
      keys.off('keydown-ENTER', this._advance, this);
    }
    this.container.destroy();
  }
}
