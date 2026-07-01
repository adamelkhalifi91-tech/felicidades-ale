import BootScene from './scenes/BootScene.js';
import LoadingScene from './scenes/LoadingScene.js';
import IntroScene from './scenes/IntroScene.js';
import MenuScene from './scenes/MenuScene.js';
import AlbumScene from './scenes/AlbumScene.js';
import SettingsScene from './scenes/SettingsScene.js';
import MapScene from './scenes/MapScene.js';
import ChapterScene from './scenes/ChapterScene.js';
import EndingScene from './scenes/EndingScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#1a120b',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1280,
    height: 720,
    parent: 'game'
  },
  dom: { createContainer: false },
  physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
  scene: [
    BootScene, LoadingScene, IntroScene, MenuScene,
    AlbumScene, SettingsScene, MapScene, ChapterScene, EndingScene
  ]
};

window.addEventListener('load', () => {
  // Phaser is loaded via CDN script tag in index.html
  window.__game = new Phaser.Game(config);
  // Unlock audio on first user gesture
  const unlock = () => {
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
    window.removeEventListener('touchstart', unlock);
    import('./systems/Audio.js').then(m => m.Audio.unlock());
  };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
  window.addEventListener('touchstart', unlock);
});
