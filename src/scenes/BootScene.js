import { Audio } from '../systems/Audio.js';
import { Save } from '../systems/Save.js';
import { preloadPhotos } from '../systems/Photos.js';

export default class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  preload() {
    // Optional real photos. If the files are missing, load errors are swallowed.
    preloadPhotos(this);
  }

  create() {
    Audio.init();
    const state = Save.load();
    Audio.setMusicVolume(state.settings.music);
    Audio.setSfxVolume(state.settings.sfx);
    const bootEl = document.getElementById('boot');
    if (bootEl) bootEl.classList.add('hide');
    this.scene.start('Menu');
  }
}
