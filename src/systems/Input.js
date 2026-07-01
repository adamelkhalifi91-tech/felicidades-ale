// Cross-platform input: WASD/arrows + shift + E + space, plus a touch joystick + A button.
import { PAL } from './Palette.js';

export class InputSystem {
  constructor(scene) {
    this.scene = scene;
    this.dir = { x: 0, y: 0 };
    this.running = false;
    this.actionPressed = false;
    this._actionListeners = [];
    this._setupKeyboard();
    this._setupTouch();
  }

  _setupKeyboard() {
    const kb = this.scene.input.keyboard;
    if (!kb) return;
    this.keys = kb.addKeys({
      up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT',
      w: 'W', a: 'A', s: 'S', d: 'D',
      shift: 'SHIFT', space: 'SPACE', e: 'E', enter: 'ENTER'
    });
    kb.on('keydown-E', () => this._fireAction());
    kb.on('keydown-SPACE', () => this._fireAction());
  }

  _setupTouch() {
    const { width, height } = this.scene.scale;
    this.stick = this.scene.add.container(0, 0).setDepth(3000).setScrollFactor(0);
    this.stickBase = this.scene.add.circle(0, 0, 60, 0x000000, 0.18);
    this.stickKnob = this.scene.add.circle(0, 0, 28, PAL.sun, 0.85);
    this.stickKnob.setStrokeStyle(2, 0x402612);
    this.stick.add([this.stickBase, this.stickKnob]);
    this.stick.setVisible(false);

    this.actionBtn = this.scene.add.container(width - 80, height - 100).setDepth(3000).setScrollFactor(0);
    const aBg = this.scene.add.circle(0, 0, 38, PAL.coral, 0.85);
    aBg.setStrokeStyle(3, 0x402612);
    const aLbl = this.scene.add.text(0, 0, 'E', {
      fontFamily: '"Caveat", cursive', fontSize: '34px', color: '#fff8e6', fontStyle: 'bold'
    }).setOrigin(0.5);
    this.actionBtn.add([aBg, aLbl]);
    aBg.setInteractive({ useHandCursor: true });
    aBg.on('pointerdown', () => this._fireAction());

    this.runBtn = this.scene.add.container(width - 80, height - 190).setDepth(3000).setScrollFactor(0);
    const rBg = this.scene.add.circle(0, 0, 28, PAL.sun, 0.85);
    rBg.setStrokeStyle(2, 0x402612);
    const rLbl = this.scene.add.text(0, 0, '▶▶', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '18px', color: '#3b2412', fontStyle: 'bold'
    }).setOrigin(0.5);
    this.runBtn.add([rBg, rLbl]);
    rBg.setInteractive({ useHandCursor: true });
    rBg.on('pointerdown', () => { this._touchRun = true; });
    rBg.on('pointerup', () => { this._touchRun = false; });
    rBg.on('pointerout', () => { this._touchRun = false; });

    this.scene.input.on('pointerdown', this._onPointerDown, this);
    this.scene.input.on('pointermove', this._onPointerMove, this);
    this.scene.input.on('pointerup', this._onPointerUp, this);
    this.scene.input.on('pointercancel', this._onPointerUp, this);
    this.scene.scale.on('resize', this._onResize, this);
  }

  _onResize() {
    const { width, height } = this.scene.scale;
    if (this.actionBtn) this.actionBtn.setPosition(width - 80, height - 100);
    if (this.runBtn) this.runBtn.setPosition(width - 80, height - 190);
  }

  _onPointerDown(p) {
    // ignore button area
    const { width, height } = this.scene.scale;
    if (p.x > width - 130 && p.y > height - 240) return;
    this.stickActive = true;
    this.stickOrigin = { x: p.x, y: p.y };
    this.stick.setPosition(p.x, p.y);
    this.stick.setVisible(true);
    this.stickKnob.setPosition(0, 0);
  }

  _onPointerMove(p) {
    if (!this.stickActive) return;
    const dx = p.x - this.stickOrigin.x;
    const dy = p.y - this.stickOrigin.y;
    const len = Math.hypot(dx, dy);
    const max = 60;
    const cl = Math.min(len, max);
    const ang = Math.atan2(dy, dx);
    this.stickKnob.setPosition(Math.cos(ang) * cl, Math.sin(ang) * cl);
    if (len < 12) { this._touchDir = { x: 0, y: 0 }; return; }
    this._touchDir = { x: Math.cos(ang), y: Math.sin(ang) };
    this._touchRunFromStick = len > 50;
  }

  _onPointerUp() {
    this.stickActive = false;
    this.stick.setVisible(false);
    this._touchDir = { x: 0, y: 0 };
    this._touchRunFromStick = false;
  }

  onAction(fn) { this._actionListeners.push(fn); }
  offAction(fn) { this._actionListeners = this._actionListeners.filter(f => f !== fn); }
  _fireAction() { this._actionListeners.forEach(f => { try { f(); } catch {} }); }

  update() {
    let dx = 0, dy = 0;
    if (this.keys) {
      if (this.keys.left.isDown || this.keys.a.isDown) dx -= 1;
      if (this.keys.right.isDown || this.keys.d.isDown) dx += 1;
      if (this.keys.up.isDown || this.keys.w.isDown) dy -= 1;
      if (this.keys.down.isDown || this.keys.s.isDown) dy += 1;
    }
    if (this._touchDir) {
      dx += this._touchDir.x;
      dy += this._touchDir.y;
    }
    const len = Math.hypot(dx, dy);
    if (len > 0) { dx /= len; dy /= len; }
    this.dir.x = dx; this.dir.y = dy;
    this.running = (this.keys && this.keys.shift.isDown) || !!this._touchRunFromStick || !!this._touchRun;
    this.moving = len > 0.01;
  }

  destroy() {
    this.scene.input.off('pointerdown', this._onPointerDown, this);
    this.scene.input.off('pointermove', this._onPointerMove, this);
    this.scene.input.off('pointerup', this._onPointerUp, this);
    this.scene.input.off('pointercancel', this._onPointerUp, this);
    this.scene.scale.off('resize', this._onResize, this);
    if (this.stick) this.stick.destroy();
    if (this.actionBtn) this.actionBtn.destroy();
    if (this.runBtn) this.runBtn.destroy();
  }
}
