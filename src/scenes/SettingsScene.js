import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { Save } from '../systems/Save.js';
import { Audio } from '../systems/Audio.js';
import { makeButton } from '../systems/UI.js';

export default class SettingsScene extends Phaser.Scene {
  constructor() { super('Settings'); }
  init(data) { this.from = (data && data.from) || 'Menu'; }

  create() {
    const { width, height } = this.scale;
    warmBackground(this, PAL.sun, PAL.cream);
    this.add.text(width / 2, 60, 'Configuración', {
      fontFamily: '"Caveat", cursive', fontSize: '48px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    const state = Save.load();

    this._slider(width / 2, 160, 'Música', state.settings.music, (v) => {
      state.settings.music = v;
      Audio.setMusicVolume(v);
      Save.save(state);
    });
    this._slider(width / 2, 250, 'Efectos', state.settings.sfx, (v) => {
      state.settings.sfx = v;
      Audio.setSfxVolume(v);
      Save.save(state);
    });

    this.add.text(width / 2, 340, 'Controles', {
      fontFamily: '"Caveat", cursive', fontSize: '28px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    this.add.text(width / 2, 380,
      'WASD / flechas para moverte · Shift para correr\nE / Espacio para interactuar\nEn móvil: arrastra para moverte · botón E para interactuar',
      { fontFamily: '"Quicksand", sans-serif', fontSize: '16px', color: PAL_HEX.shadow, align: 'center', lineSpacing: 4 }
    ).setOrigin(0.5);

    makeButton(this, width / 2, height - 60, 'Volver', () => this.scene.start(this.from), { width: 220 });
  }

  _slider(x, y, label, value, onChange) {
    this.add.text(x - 220, y, label, {
      fontFamily: '"Caveat", cursive', fontSize: '26px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0, 0.5);
    const track = this.add.graphics();
    const w = 320;
    track.fillStyle(PAL.earth, 1);
    track.fillRoundedRect(x - w / 2, y - 8, w, 16, 8);
    const fill = this.add.graphics();
    const knob = this.add.circle(x - w / 2 + w * value, y, 14, PAL.peach);
    knob.setStrokeStyle(2, PAL.shadow);
    knob.setInteractive({ draggable: true, useHandCursor: true });
    const draw = () => {
      fill.clear();
      fill.fillStyle(PAL.sun, 1);
      fill.fillRoundedRect(x - w / 2, y - 8, knob.x - (x - w / 2), 16, 8);
    };
    draw();
    this.input.setDraggable(knob);
    knob.on('drag', (p, dx) => {
      const nx = Phaser.Math.Clamp(dx, x - w / 2, x + w / 2);
      knob.x = nx;
      const v = (nx - (x - w / 2)) / w;
      onChange(v);
      draw();
    });
  }
}
