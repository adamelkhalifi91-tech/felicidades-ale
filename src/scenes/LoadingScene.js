import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { LOADING_PHRASES } from '../data/script.js';

export default class LoadingScene extends Phaser.Scene {
  constructor() { super('Loading'); }

  init(data) { this.next = data.next || 'Menu'; this.payload = data.payload || {}; }

  create() {
    warmBackground(this, PAL.peach, PAL.cream);
    const { width, height } = this.scale;
    const phrase = LOADING_PHRASES[Math.floor(Math.random() * LOADING_PHRASES.length)];
    const t = this.add.text(width / 2, height / 2 - 20, phrase, {
      fontFamily: '"Caveat", cursive',
      fontSize: '38px',
      color: PAL_HEX.shadow,
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: width * 0.8 }
    }).setOrigin(0.5);
    t.alpha = 0;
    this.tweens.add({ targets: t, alpha: 1, duration: 600 });

    // Loading dots
    const dots = this.add.text(width / 2, height / 2 + 50, '. . .', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '24px', color: PAL_HEX.shadow
    }).setOrigin(0.5);
    this.tweens.add({ targets: dots, alpha: { from: 0.3, to: 1 }, duration: 700, yoyo: true, repeat: -1 });

    this.time.delayedCall(1400, () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start(this.next, this.payload);
      });
    });
  }
}
