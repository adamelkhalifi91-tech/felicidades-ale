import { Audio } from '../systems/Audio.js';
import { INTRO } from '../data/script.js';

export default class IntroScene extends Phaser.Scene {
  constructor() { super('Intro'); }

  create() {
    const { width, height } = this.scale;
    Audio.unlock();
    Audio.startMusic('warm');

    const bg = this.add.rectangle(0, 0, width, height, 0x000000).setOrigin(0);

    // Stars at left and right
    const star1 = this._makeStar(width * 0.32, height * 0.5);
    const star2 = this._makeStar(width * 0.68, height * 0.5);
    star1.setAlpha(0); star2.setAlpha(0);

    const txt1 = this._caveat(width * 0.32, height * 0.5 + 90, INTRO.star1.join('\n'));
    const txt2 = this._caveat(width * 0.68, height * 0.5 + 90, INTRO.star2.join('\n'));
    txt1.setAlpha(0); txt2.setAlpha(0);

    const voice = this.add.text(width / 2, height * 0.18, '', {
      fontFamily: '"Caveat", cursive',
      fontSize: '32px', color: '#fde7b9', align: 'center',
      wordWrap: { width: width * 0.85 }, fontStyle: 'bold'
    }).setOrigin(0.5);

    const sequence = async () => {
      await this._wait(700);
      await this._fadeIn(star1, 800);
      await this._fadeIn(txt1, 500);
      await this._wait(1500);
      await this._fadeIn(star2, 800);
      await this._fadeIn(txt2, 500);
      await this._wait(1500);
      for (const line of INTRO.voice) {
        await this._typeText(voice, line, 35);
        await this._wait(1300);
        await this._fadeOut(voice, 250);
        voice.setText('');
        voice.setAlpha(1);
      }
      await this._wait(500);
      // stars come together
      this.tweens.add({ targets: [star1, txt1], x: width / 2, alpha: 1, duration: 1800, ease: 'Sine.easeInOut' });
      this.tweens.add({ targets: [star2, txt2], x: width / 2, alpha: 1, duration: 1800, ease: 'Sine.easeInOut' });
      await this._wait(1900);
      // flash of light
      const flash = this.add.rectangle(0, 0, width, height, 0xfff5e0, 0).setOrigin(0);
      this.tweens.add({ targets: flash, alpha: 1, duration: 600, yoyo: true, hold: 200 });
      await this._wait(1400);
      // location text
      for (const line of INTRO.location) {
        const loc = this.add.text(width / 2, height / 2, line, {
          fontFamily: '"Caveat", cursive',
          fontSize: '60px', color: '#fff5e0', fontStyle: 'bold'
        }).setOrigin(0.5).setAlpha(0);
        await this._fadeIn(loc, 600);
        await this._wait(900);
        await this._fadeOut(loc, 400);
        loc.destroy();
      }
      await this._wait(400);
      this.cameras.main.fadeOut(600, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('Loading', { next: 'Chapter', payload: { id: 1 } });
      });
    };
    sequence();

    // skip
    const skip = this.add.text(width - 16, 16, 'Saltar intro ▷', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: '#fde7b9'
    }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    skip.on('pointerdown', () => {
      this.tweens.killAll();
      this.cameras.main.fadeOut(300, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('Loading', { next: 'Chapter', payload: { id: 1 } });
      });
    });
  }

  _makeStar(x, y) {
    const c = this.add.container(x, y);
    const halo = this.add.circle(0, 0, 38, 0xfff5e0, 0.18);
    const star = this.add.star(0, 0, 5, 6, 18, 0xfde7b9);
    star.setStrokeStyle(2, 0xfff5e0);
    c.add([halo, star]);
    this.tweens.add({ targets: halo, scale: { from: 0.9, to: 1.2 }, duration: 1400, yoyo: true, repeat: -1 });
    this.tweens.add({ targets: star, angle: 360, duration: 9000, repeat: -1 });
    return c;
  }

  _caveat(x, y, t) {
    return this.add.text(x, y, t, {
      fontFamily: '"Caveat", cursive', fontSize: '22px', color: '#fde7b9', align: 'center'
    }).setOrigin(0.5);
  }

  _wait(ms) { return new Promise(r => this.time.delayedCall(ms, r)); }
  _fadeIn(t, ms) { return new Promise(r => this.tweens.add({ targets: t, alpha: 1, duration: ms, onComplete: r })); }
  _fadeOut(t, ms) { return new Promise(r => this.tweens.add({ targets: t, alpha: 0, duration: ms, onComplete: r })); }
  _typeText(target, full, perCharMs) {
    return new Promise(resolve => {
      let i = 0;
      target.setText('');
      target.setAlpha(1);
      const ev = this.time.addEvent({
        delay: perCharMs, loop: true, callback: () => {
          i++;
          target.setText(full.substring(0, i));
          if (i >= full.length) { ev.remove(); resolve(); }
        }
      });
    });
  }
}
