import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { Save } from '../systems/Save.js';
import { makeButton } from '../systems/UI.js';
import { CHAPTERS } from '../data/script.js';

// Map shown between chapters. Shows the literal "se ilumina X" cue from GDD.
const PLACES = [
  { id: 1, label: 'Aula de Infantil', icon: '🏫' },
  { id: 2, label: 'Colegio (Primaria)', icon: '🏫' },
  { id: 3, label: 'El Bar', icon: '🍽️' },
  { id: 4, label: 'SPAR', icon: '🛒' },
  { id: 5, label: 'Guagua', icon: '🚌' },
  { id: 6, label: 'Playa', icon: '🏖️' },
  { id: 7, label: 'Casa de Alejandra', icon: '🏠' },
  { id: 8, label: 'Instituto', icon: '🎓' },
  { id: 9, label: 'Bachillerato final', icon: '📚' },
  { id: 10, label: 'Universidad', icon: '🎓' }
];

export default class MapScene extends Phaser.Scene {
  constructor() { super('Map'); }
  init(data) { this.next = (data && data.next) || 2; }

  create() {
    const { width, height } = this.scale;
    warmBackground(this, PAL.sky, PAL.cream);
    const state = Save.load();

    this.add.text(width / 2, 60, 'El Tablero — Gran Canaria', {
      fontFamily: '"Caveat", cursive', fontSize: '40px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);

    const sub = 'Capítulo ' + this.next + ' desbloqueado';
    this.add.text(width / 2, 100, sub, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '18px',
      color: PAL_HEX.shadow
    }).setOrigin(0.5);

    // Pseudo-map area
    const mapW = Math.min(720, width - 60);
    const mapH = Math.min(420, height - 280);
    const mx = width / 2 - mapW / 2;
    const my = 140;
    const g = this.add.graphics();
    g.fillStyle(PAL.leaf, 0.35);
    g.fillRoundedRect(mx, my, mapW, mapH, 18);
    g.lineStyle(3, PAL.forest, 0.6);
    g.strokeRoundedRect(mx, my, mapW, mapH, 18);
    // some roads
    g.lineStyle(6, PAL.cream, 0.6);
    g.lineBetween(mx + 20, my + mapH * 0.5, mx + mapW - 20, my + mapH * 0.5);
    g.lineBetween(mx + mapW * 0.5, my + 20, mx + mapW * 0.5, my + mapH - 20);

    // pins
    const positions = [
      { rx: 0.15, ry: 0.25 }, { rx: 0.30, ry: 0.55 }, { rx: 0.20, ry: 0.78 },
      { rx: 0.45, ry: 0.30 }, { rx: 0.55, ry: 0.75 }, { rx: 0.78, ry: 0.85 },
      { rx: 0.40, ry: 0.55 }, { rx: 0.75, ry: 0.45 }, { rx: 0.85, ry: 0.20 },
      { rx: 0.65, ry: 0.20 }
    ];
    PLACES.forEach((p, i) => {
      const x = mx + mapW * positions[i].rx;
      const y = my + mapH * positions[i].ry;
      const isNext = p.id === this.next;
      const isDone = state.chapter > p.id || (state.chapter === p.id && state.memories.length >= p.id);
      const pin = this.add.container(x, y);
      const cir = this.add.circle(0, 0, isNext ? 22 : 16, isNext ? PAL.sun : (isDone ? PAL.coral : PAL.earth), 0.95);
      cir.setStrokeStyle(2, PAL.shadow);
      const ic = this.add.text(0, 0, p.icon, { fontSize: isNext ? '24px' : '18px' }).setOrigin(0.5);
      const lbl = this.add.text(0, 28, p.label, {
        fontFamily: '"Caveat", cursive', fontSize: '16px', color: PAL_HEX.shadow, fontStyle: 'bold'
      }).setOrigin(0.5);
      pin.add([cir, ic, lbl]);
      if (isNext) {
        this.tweens.add({ targets: cir, scale: { from: 1, to: 1.18 }, duration: 800, yoyo: true, repeat: -1 });
      }
    });

    makeButton(this, width / 2, my + mapH + 60, 'Continuar →', () => {
      this.scene.start('Loading', { next: 'Chapter', payload: { id: this.next } });
    }, { width: 260 });
  }
}
