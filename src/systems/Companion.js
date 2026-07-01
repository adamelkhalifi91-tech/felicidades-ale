import { COMPANION_LINES } from '../data/script.js';

// Marwa always follows Alejandra. Stays behind by 40-60px.
// If Alejandra runs too far, Marwa says her literal "Espera... ¡Voy detras!" line.
export class Companion {
  constructor(scene, sprite, target, dialogue) {
    this.scene = scene;
    this.sprite = sprite;
    this.target = target; // Alejandra container
    this.dialogue = dialogue;
    this.speed = 2.2;
    this.maxSpeed = 3.6;
    this.lastShout = 0;
    this.lastHint = 0;
  }

  update(dt) {
    const dx = this.target.x - this.sprite.x;
    const dy = this.target.y - this.sprite.y;
    const dist = Math.hypot(dx, dy);
    const desired = 50;
    if (dist > desired) {
      const f = Math.min(this.maxSpeed, (dist - desired) * 0.12);
      const nx = dx / dist;
      const ny = dy / dist;
      this.sprite.x += nx * f;
      this.sprite.y += ny * f;
      this.sprite.bob(dt, f > 0.4);
    } else {
      this.sprite.bob(dt, false);
    }
    if (dist > 240 && Date.now() - this.lastShout > 4000) {
      this.lastShout = Date.now();
      if (this.dialogue && !this.dialogue.active) {
        this.dialogue.show([{ speaker: 'Marwa', text: COMPANION_LINES.tooFar }]);
      }
    }
  }

  // Random gentle hint - calls when player has been stalled
  hintRandom() {
    if (!this.dialogue || this.dialogue.active) return;
    if (Date.now() - this.lastHint < 25000) return;
    this.lastHint = Date.now();
    const line = Math.random() < 0.5 ? COMPANION_LINES.hint1 : COMPANION_LINES.hint2;
    this.dialogue.show([{ speaker: 'Marwa', text: line }]);
  }
}
