import { PAL, PAL_HEX, warmBackground } from '../systems/Palette.js';
import { CHAPTERS } from '../data/script.js';
import { CHAPTERS_CONFIG } from '../data/chapters.js';
import { Save } from '../systems/Save.js';
import { Audio } from '../systems/Audio.js';
import { Dialogue } from '../systems/Dialogue.js';
import { InputSystem } from '../systems/Input.js';
import { Companion } from '../systems/Companion.js';
import { makeCharacter, drawRoom, makeTree, makeProp, sparkle } from '../systems/Art.js';
import { makeButton, makeHud, showToast } from '../systems/UI.js';
import { keyForMemoryTitle, keyForFinalPhoto, resolveTextureKey } from '../systems/Photos.js';
import {
  puzzleSort, puzzleSelect, puzzleCodeLock, puzzleMemoryOrders,
  puzzleChaseCoin, puzzleLightsLeverMaze, puzzleJigsaw, puzzleSync,
  puzzleExam, puzzleSokoban, puzzleSequenceLights, puzzleCooperation,
  puzzleTvChannels, puzzleCartCircuit, puzzleStealth, puzzleMapConnect,
  puzzleFindCorrect
} from '../systems/Puzzles.js';

export default class ChapterScene extends Phaser.Scene {
  constructor() { super('Chapter'); }

  init(data) {
    this.chapterId = (data && data.id) || 1;
    this.config = CHAPTERS_CONFIG[this.chapterId - 1];
    this.chapter = this.config.data;
  }

  create() {
    const { width, height } = this.scale;
    const state = Save.load();
    Audio.unlock();
    Audio.startMusic(this.chapterId >= 9 ? 'sad' : 'warm');

    // Camera setup: world bigger than viewport; camera follows player
    const room = this.config.room;
    this.cameras.main.setBackgroundColor('#' + room.bg.toString(16).padStart(6, '0'));
    this.physics && this.physics.world && this.physics.world.setBounds(0, 0, room.width, room.height);

    // Build world
    this.world = this.add.container(0, 0);
    // floor
    const floor = drawRoom(this, 0, 0, room.width, room.height, room.floor, room.accent);
    this.world.add(floor);
    // props
    (room.props || []).forEach(p => {
      const prop = makeProp(this, p.x, p.y, p.type, p.label);
      this.world.add(prop);
    });
    // trees decoration around perimeter for warmth
    for (let i = 0; i < 8; i++) {
      const t = makeTree(this, Math.random() * room.width, 30 + Math.random() * 30, 0.6 + Math.random() * 0.3);
      this.world.add(t);
    }

    // Zone indicators (soft pulsing rings)
    this.zoneNodes = {};
    Object.entries(room.zones || {}).forEach(([name, pos]) => {
      const ring = this.add.circle(pos.x, pos.y, 36, PAL.sun, 0.18);
      ring.setStrokeStyle(2, PAL.sun, 0.7);
      this.world.add(ring);
      this.tweens.add({ targets: ring, scale: { from: 0.85, to: 1.2 }, duration: 1200, yoyo: true, repeat: -1 });
      const lbl = this.add.text(pos.x, pos.y - 50, name, {
        fontFamily: '"Caveat", cursive', fontSize: '16px', color: PAL_HEX.shadow, fontStyle: 'bold'
      }).setOrigin(0.5);
      this.world.add(lbl);
      this.zoneNodes[name] = { ring, lbl, pos, active: false };
    });

    // Characters
    const spawn = room.spawn || { x: room.width / 2, y: room.height / 2 };
    this.ale = makeCharacter(this, spawn.x, spawn.y, { skin: PAL.ale, hair: PAL.hair1, shirt: PAL.shirtA, name: 'Alejandra' });
    this.world.add(this.ale);
    this.marwa = makeCharacter(this, spawn.x - 60, spawn.y + 20, { skin: PAL.marwa, hair: PAL.hair2, shirt: PAL.shirtM, name: 'Marwa' });
    this.world.add(this.marwa);

    // HUD - fixed to camera
    this.hud = makeHud(this, this.chapterId, state.memories.length, 10);
    const totalH = 40;
    // Title strip
    this.titleStrip = this.add.container(width / 2, 60).setScrollFactor(0).setDepth(2500);
    const tg = this.add.graphics();
    tg.fillStyle(PAL.shadow, 0.78);
    tg.fillRoundedRect(-260, -22, 520, 44, 12);
    const tTitle = this.add.text(0, -2, this.chapter.title + ' — ' + this.chapter.name, {
      fontFamily: '"Caveat", cursive', fontSize: '22px', color: '#fde7b9', fontStyle: 'bold', align: 'center'
    }).setOrigin(0.5);
    const tMeta = this.add.text(0, 16, this.chapter.meta, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '12px', color: '#fde7b9'
    }).setOrigin(0.5);
    this.titleStrip.add([tg, tTitle, tMeta]);
    this.time.delayedCall(4000, () => {
      this.tweens.add({ targets: this.titleStrip, alpha: 0, duration: 800, onComplete: () => this.titleStrip.setVisible(false) });
    });

    // Objective strip
    this.objective = this.add.container(width / 2, 100).setScrollFactor(0).setDepth(2400);
    const og = this.add.graphics();
    og.fillStyle(PAL.sun, 0.85);
    og.fillRoundedRect(-280, -18, 560, 36, 10);
    og.lineStyle(2, PAL.shadow, 0.6);
    og.strokeRoundedRect(-280, -18, 560, 36, 10);
    this.objectiveText = this.add.text(0, 0, this.chapter.goal, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow,
      fontStyle: 'bold', align: 'center', wordWrap: { width: 540 }
    }).setOrigin(0.5);
    this.objective.add([og, this.objectiveText]);

    // Album shortcut button
    const albumBtn = makeButton(this, width - 90, 70, '📷 Álbum', () => {
      this.scene.pause();
      this.scene.launch('Album', { from: 'Chapter' });
      // Album scene returns to Menu, so we need to handle resume via pause/resume hooks below
    }, { width: 130, height: 36, fontSize: 18 });
    albumBtn.setDepth(2510);

    // Dialogue + input + companion
    this.dialogue = new Dialogue(this);
    this.inputSys = new InputSystem(this);
    this.companion = new Companion(this, this.marwa, this.ale, this.dialogue);

    // Camera follow
    this.cameras.main.startFollow(this.ale, true, 0.12, 0.12);
    this.cameras.main.setBounds(0, 0, room.width, room.height);

    // Interaction prompt (E)
    this.prompt = this.add.text(0, -50, 'Pulsa E', {
      fontFamily: '"Caveat", cursive', fontSize: '20px',
      color: '#fff8e6', fontStyle: 'bold',
      backgroundColor: '#3b2412',
      padding: { left: 8, right: 8, top: 4, bottom: 4 }
    }).setOrigin(0.5).setVisible(false).setDepth(2200);

    // Step engine
    this.stepIdx = 0;
    this.controlsEnabled = true;
    this._steps = this.config.steps;

    // Step pacing helpers
    this.inputSys.onAction(() => this._tryInteract());

    // Begin
    this.time.delayedCall(500, () => this._runStep());
  }

  update(_, dt) {
    if (this.inputSys) {
      this.inputSys.update();
      if (this.controlsEnabled) {
        const speed = this.inputSys.running ? 4.4 : 2.8;
        const dx = this.inputSys.dir.x * speed;
        const dy = this.inputSys.dir.y * speed;
        const room = this.config.room;
        this.ale.x = Phaser.Math.Clamp(this.ale.x + dx, 30, room.width - 30);
        this.ale.y = Phaser.Math.Clamp(this.ale.y + dy, 30, room.height - 30);
        this.ale.bob(dt, this.inputSys.moving);
        if (this.inputSys.moving && Math.random() < 0.01) Audio.step();
      }
    }
    if (this.companion) this.companion.update(dt);

    // active zone proximity
    if (this._waitingZone) {
      const z = this.zoneNodes[this._waitingZone];
      if (z) {
        const d = Math.hypot(this.ale.x - z.pos.x, this.ale.y - z.pos.y);
        if (d < 60) {
          this.prompt.setPosition(this.ale.x, this.ale.y - 50).setVisible(true);
        } else {
          this.prompt.setVisible(false);
        }
      }
    } else {
      this.prompt.setVisible(false);
    }
    // Sparkles
    if (this._sparkles) {
      for (let i = this._sparkles.length - 1; i >= 0; i--) {
        const s = this._sparkles[i];
        const d = Math.hypot(this.ale.x - s.x, this.ale.y - s.y);
        if (d < 30) {
          Audio.click(880 + i * 30);
          s.destroy();
          this._sparkles.splice(i, 1);
          if (this._sparkleHint) {
            const hint = this._sparkleHint;
            this._sparkleHint = null; // show only once per round
            this.dialogue.show([hint], () => {});
          }
          this._collectProgress();
        }
      }
    }
  }

  _collectProgress() {
    const remaining = this._sparkles ? this._sparkles.length : 0;
    if (this._collectLabel) this._collectLabel.setText(this._collectTitle + ' — ' + (this._collectTotal - remaining) + '/' + this._collectTotal);
    if (remaining === 0 && this._collectResolver) {
      const r = this._collectResolver; this._collectResolver = null;
      const cb = () => { if (this._collectLabel) { this._collectLabel.destroy(); this._collectLabel = null; } r(); };
      if (this._collectLastLine) {
        const ll = this._collectLastLine; this._collectLastLine = null;
        this.dialogue.show([ll], cb);
      } else cb();
    }
  }

  _tryInteract() {
    if (this._waitingZone) {
      const z = this.zoneNodes[this._waitingZone];
      if (!z) return;
      const d = Math.hypot(this.ale.x - z.pos.x, this.ale.y - z.pos.y);
      if (d < 60) {
        const resolver = this._zoneResolver;
        this._zoneResolver = null;
        this._waitingZone = null;
        this.prompt.setVisible(false);
        resolver && resolver();
      }
    }
  }

  // ===== Step engine =====
  async _runStep() {
    if (this.stepIdx >= this._steps.length) {
      // Should have been handled by chapterEnd/ending
      return;
    }
    const step = this._steps[this.stepIdx++];
    try {
      await this._execStep(step);
    } catch (e) {
      console.error('Step failed', step, e);
    }
    this._runStep();
  }

  _execStep(step) {
    switch (step.type) {
      case 'dialogue': return this._doDialogue(step.lines);
      case 'tutorial': return this._doTutorial(step.lines);
      case 'subtitle': return this._doSubtitle(step.title, step.lines);
      case 'visit': return this._doVisit(step);
      case 'goTo': return this._doGoTo(step.zone);
      case 'collect': return this._doCollect(step);
      case 'puzzle': return this._doPuzzle(step);
      case 'memoryUnlock': return this._doMemoryUnlock(step.memory);
      case 'photoFinal': return this._doPhotoFinal(step.name);
      case 'chapterEnd': return this._doChapterEnd(step);
      case 'ending': return this._doEnding();
      default: return Promise.resolve();
    }
  }

  _doDialogue(lines) {
    this.controlsEnabled = false;
    return new Promise(resolve => {
      this.dialogue.show(lines, () => {
        this.controlsEnabled = true;
        resolve();
      });
    });
  }

  _doTutorial(lines) {
    const { width } = this.scale;
    this.controlsEnabled = false;
    return new Promise(resolve => {
      const c = this.add.container(width / 2, 220).setScrollFactor(0).setDepth(3000);
      const g = this.add.graphics();
      const w = Math.min(420, width - 40), h = 280;
      g.fillStyle(PAL.paper, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
      g.lineStyle(3, PAL.shadow, 0.7);
      g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
      const title = this.add.text(0, -h / 2 + 16, 'Controles', {
        fontFamily: '"Caveat", cursive', fontSize: '28px', color: PAL_HEX.shadow, fontStyle: 'bold'
      }).setOrigin(0.5, 0);
      const body = this.add.text(0, -h / 2 + 60, lines.join('\n'), {
        fontFamily: '"Quicksand", sans-serif', fontSize: '16px', color: PAL_HEX.shadow,
        align: 'center', lineSpacing: 6
      }).setOrigin(0.5, 0);
      const btn = makeButton(this, 0, h / 2 - 36, 'Entendido', () => {
        c.destroy();
        this.controlsEnabled = true;
        resolve();
      }, { width: 200, height: 40 });
      c.add([g, title, body, btn]);
    });
  }

  _doSubtitle(title, lines) {
    this.controlsEnabled = false;
    const { width, height } = this.scale;
    return new Promise(resolve => {
      const c = this.add.container(width / 2, height / 2).setScrollFactor(0).setDepth(3000);
      const veil = this.add.rectangle(0, 0, width, height, 0x000000, 0.6).setScrollFactor(0).setDepth(2999);
      const t = this.add.text(0, -40, title, {
        fontFamily: '"Caveat", cursive', fontSize: '36px',
        color: '#fff8e6', fontStyle: 'bold'
      }).setOrigin(0.5);
      const sub = this.add.text(0, 20, lines.join('\n'), {
        fontFamily: '"Caveat", cursive', fontSize: '26px',
        color: '#fde7b9', align: 'center', wordWrap: { width: width * 0.8 }, lineSpacing: 4
      }).setOrigin(0.5);
      c.add([t, sub]);
      this.time.delayedCall(2600, () => {
        this.tweens.add({
          targets: [c, veil], alpha: 0, duration: 500, onComplete: () => {
            c.destroy(); veil.destroy();
            this.controlsEnabled = true;
            resolve();
          }
        });
      });
    });
  }

  _doVisit(step) {
    // Visit zones in order. Each zone has a dialogue.
    this.objectiveText.setText(step.title || 'Explora el aula');
    const visit = async () => {
      for (const z of step.zones) {
        await this._gotoZone(z.name);
        await this._doDialogue(z.dialogue);
      }
    };
    return visit();
  }

  _doGoTo(zoneName) {
    this.objectiveText.setText('Acércate a: ' + zoneName);
    return this._gotoZone(zoneName);
  }

  _gotoZone(name) {
    const z = this.zoneNodes[name];
    if (!z) { console.warn('Zone missing', name); return Promise.resolve(); }
    // highlight
    Object.values(this.zoneNodes).forEach(zn => zn.ring.setStrokeStyle(2, PAL.sun, 0.4));
    z.ring.setStrokeStyle(3, PAL.coral, 1);
    this._waitingZone = name;
    return new Promise(resolve => { this._zoneResolver = resolve; });
  }

  _doCollect(step) {
    this.objectiveText.setText(step.title);
    const room = this.config.room;
    this._sparkles = [];
    for (let i = 0; i < step.count; i++) {
      const x = 80 + Math.random() * (room.width - 160);
      const y = 80 + Math.random() * (room.height - 160);
      const s = sparkle(this, x, y);
      this.world.add(s);
      this._sparkles.push(s);
    }
    this._collectTitle = step.title;
    this._collectTotal = step.count;
    if (this._collectLabel) this._collectLabel.destroy();
    this._collectLabel = this.add.text(this.scale.width / 2, 140, step.title + ' — 0/' + step.count, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '16px', color: '#fff8e6',
      backgroundColor: '#3b2412dd', padding: { left: 8, right: 8, top: 4, bottom: 4 },
      fontStyle: 'bold'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(2500);
    if (step.perItemLine) this._sparkleHint = step.perItemLine;
    if (step.lastLine) this._collectLastLine = step.lastLine;
    return new Promise(resolve => { this._collectResolver = resolve; });
  }

  async _doPuzzle(step) {
    this.controlsEnabled = false;
    let ok = false;
    switch (step.kind) {
      case 'sort':
        ok = await puzzleSort(this, step.title || 'Ordena', step.items, 'Ese no es el siguiente.', () => this.companion.hintRandom());
        if (step.subtitle) {/* already shown */}
        break;
      case 'jigsaw':
        ok = await puzzleJigsaw(this, step.count, step.title || 'Coloca las piezas', step.hint);
        break;
      case 'memoryOrders':
        ok = await puzzleMemoryOrders(this, step.pedidos, step.wrongLine);
        break;
      case 'lights':
        ok = await puzzleLightsLeverMaze(this, step.title);
        break;
      case 'chaseCoin':
        ok = await puzzleChaseCoin(this, step.title);
        break;
      case 'select': {
        ok = await puzzleSelect(this, step.title, step.options, step.correctIdx, {
          subtitle: step.subtitle,
          wrongToast: step.wrongLines && step.wrongLines[0] ? (step.wrongLines[0].text || step.wrongLines[0]) : undefined
        });
        if (ok && step.rightLines) await this._doDialogue(step.rightLines);
        break;
      }
      case 'codeLock':
        ok = await puzzleCodeLock(this, step.title, step.code, step.subtitle);
        break;
      case 'find':
        ok = await puzzleFindCorrect(this, step.title, step.options, step.correctIdx);
        break;
      case 'sokoban':
        ok = await puzzleSokoban(this, step.title);
        break;
      case 'cart':
        ok = await puzzleCartCircuit(this, step.title);
        break;
      case 'stealth':
        ok = await puzzleStealth(this, step.title, step.guardLine);
        break;
      case 'sync':
        ok = await puzzleSync(this, step.title);
        break;
      case 'sequence':
        ok = await puzzleSequenceLights(this, step.title, step.items);
        break;
      case 'tvChannels':
        ok = await puzzleTvChannels(this, step.title);
        break;
      case 'cooperation':
        ok = await puzzleCooperation(this, step.title);
        break;
      case 'mapConnect':
        ok = await puzzleMapConnect(this, step.title);
        break;
      case 'exam':
        ok = await puzzleExam(this, step.title);
        break;
      default:
        console.warn('Unknown puzzle kind', step.kind);
    }
    this.controlsEnabled = true;
  }

  _doMemoryUnlock(memory) {
    // Keep controls enabled so the player can walk to the floating photo.
    this.controlsEnabled = true;
    const { width, height } = this.scale;
    return new Promise(resolve => {
      // Photo floats in front of player
      const px = this.ale.x;
      const py = this.ale.y - 80;
      const photo = this.add.container(px, py).setDepth(1500);
      const g = this.add.graphics();
      g.fillStyle(0xffffff, 1);
      g.fillRoundedRect(-60, -45, 120, 90, 8);
      g.lineStyle(3, PAL.shadow, 0.8);
      g.strokeRoundedRect(-60, -45, 120, 90, 8);
      photo.add(g);
      const key = resolveTextureKey(this, keyForMemoryTitle(memory.title));
      if (key) {
        const img = this.add.image(0, -12, key);
        const pw = 108, ph = 60;
        const s = Math.max(pw / img.width, ph / img.height);
        img.setScale(s);
        img.setCrop((img.width - pw / s) / 2, (img.height - ph / s) / 2, pw / s, ph / s);
        photo.add(img);
      } else {
        const fb = this.add.graphics();
        fb.fillStyle(PAL.sky, 1);
        fb.fillRect(-54, -39, 108, 60);
        fb.fillStyle(PAL.sun, 1);
        fb.fillCircle(34, -22, 10);
        fb.fillStyle(PAL.leaf, 1);
        fb.fillTriangle(-54, 21, 54, 21, 0, -5);
        photo.add(fb);
      }
      const lbl = this.add.text(0, 32, memory.title, {
        fontFamily: '"Caveat", cursive', fontSize: '14px', color: PAL_HEX.shadow, fontStyle: 'bold'
      }).setOrigin(0.5);
      photo.add(lbl);
      this.world.add(photo);
      this.tweens.add({ targets: photo, y: py - 15, duration: 1200, yoyo: true, repeat: -1 });
      this.tweens.add({ targets: photo, angle: { from: -4, to: 4 }, duration: 1500, yoyo: true, repeat: -1 });

      const hint = this.add.text(this.scale.width / 2, 140, 'Una fotografía flotando.', {
        fontFamily: '"Quicksand", sans-serif', fontSize: '16px', color: '#fff8e6',
        backgroundColor: '#3b2412dd', padding: { left: 8, right: 8, top: 4, bottom: 4 }, fontStyle: 'bold'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(2500);

      // movement check
      const checker = this.time.addEvent({
        delay: 80, loop: true, callback: () => {
          const d = Math.hypot(this.ale.x - photo.x, this.ale.y - photo.y);
          if (d < 60) {
            this.prompt.setPosition(this.ale.x, this.ale.y - 50).setVisible(true);
          } else {
            this.prompt.setVisible(false);
          }
        }
      });
      const onAct = () => {
        const d = Math.hypot(this.ale.x - photo.x, this.ale.y - photo.y);
        if (d > 60) return;
        Audio.camera();
        checker.remove();
        this.prompt.setVisible(false);
        hint.destroy();
        // Camera click flash
        const flash = this.add.rectangle(0, 0, width, height, 0xffffff, 0).setOrigin(0).setScrollFactor(0).setDepth(2999);
        this.tweens.add({ targets: flash, alpha: 0.75, duration: 70, yoyo: true, onComplete: () => flash.destroy() });
        this.tweens.add({
          targets: photo,
          scale: 1.7, alpha: 0,
          duration: 600,
          onComplete: () => {
            photo.destroy();
            // Save memory
            const state = Save.load();
            Save.addMemory(state, memory);
            Save.setChapter(state, this.chapterId + 1);
            // Update HUD
            this.hud.setRight('📸 ' + state.memories.length + '/10');
            // Show memory card
            this._showMemoryCard(memory, () => {
              this.inputSys.offAction(onAct);
              this.controlsEnabled = true;
              resolve();
            });
          }
        });
      };
      this.inputSys.onAction(onAct);
    });
  }

  _showMemoryCard(memory, cb) {
    const { width, height } = this.scale;
    const veil = this.add.rectangle(0, 0, width, height, 0x000000, 0.6).setOrigin(0).setScrollFactor(0).setDepth(3500);
    const c = this.add.container(width / 2, height / 2).setScrollFactor(0).setDepth(3501);
    const w = Math.min(500, width * 0.9), h = Math.min(480, height * 0.85);
    // Card background FIRST (bottom of container).
    const g = this.add.graphics();
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    g.lineStyle(3, PAL.shadow, 0.7);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
    c.add(g);
    const pwm = w - 48, phm = 180;
    const pxm = -w / 2 + 24, pym = -h / 2 + 24;
    const memKey = resolveTextureKey(this, keyForMemoryTitle(memory.title));
    if (memKey) {
      const img = this.add.image(pxm + pwm / 2, pym + phm / 2, memKey);
      const s = Math.max(pwm / img.width, phm / img.height);
      img.setScale(s);
      img.setCrop((img.width - pwm / s) / 2, (img.height - phm / s) / 2, pwm / s, phm / s);
      c.add(img);
      const frame = this.add.graphics();
      frame.lineStyle(2, PAL.shadow, 0.5);
      frame.strokeRect(pxm, pym, pwm, phm);
      c.add(frame);
    } else {
      const fb = this.add.graphics();
      fb.fillStyle(PAL.sky, 1);
      fb.fillRect(pxm, pym, pwm, phm);
      fb.fillStyle(PAL.sun, 1);
      fb.fillCircle(w / 2 - 80, -h / 2 + 60, 22);
      fb.fillStyle(PAL.leaf, 1);
      fb.fillRect(pxm, pym + phm - 36, pwm, 36);
      c.add(fb);
    }
    const cap = this.add.text(0, -h / 2 + 220, '📸  ' + memory.title, {
      fontFamily: '"Caveat", cursive', fontSize: '34px',
      color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    const date = this.add.text(0, -h / 2 + 256, memory.date, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow
    }).setOrigin(0.5);
    const desc = this.add.text(0, -h / 2 + 290, memory.desc, {
      fontFamily: '"Quicksand", sans-serif', fontSize: '16px',
      color: PAL_HEX.shadow, align: 'center', wordWrap: { width: w - 60 }, lineSpacing: 4
    }).setOrigin(0.5, 0);
    const btn = makeButton(this, 0, h / 2 - 38, 'Continuar', () => {
      veil.destroy(); c.destroy(); cb && cb();
    }, { width: 200, height: 40 });
    c.add([cap, date, desc, btn]);
  }

  async _doChapterEnd(step) {
    const state = Save.load();
    Save.setChapter(state, this.chapterId + 1);
    const nextId = this.chapterId + 1;
    const lines = ['Recuerdo recuperado: ' + state.memories.length + '/10'];
    if (step.nextLabel) lines.push(step.nextLabel);
    await this._doSubtitle('Capítulo completado.', lines);
    Audio.stopMusic();
    this.cameras.main.fadeOut(500, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Map', { next: nextId });
    });
  }

  _doPhotoFinal(name) {
    // Final-chapter photo unlocks - silent (the photo names ARE listed in GDD ch10).
    // Keep controls enabled so the player can walk to the floating photo.
    this.controlsEnabled = true;
    const { width, height } = this.scale;
    return new Promise(resolve => {
      const px = this.ale.x;
      const py = this.ale.y - 80;
      const photo = this.add.container(px, py).setDepth(1500);
      const g = this.add.graphics();
      g.fillStyle(0xffffff, 1);
      g.fillRoundedRect(-60, -45, 120, 90, 8);
      g.lineStyle(3, PAL.shadow, 0.8);
      g.strokeRoundedRect(-60, -45, 120, 90, 8);
      photo.add(g);
      const finalKey = resolveTextureKey(this, keyForFinalPhoto(name));
      if (finalKey) {
        const img = this.add.image(0, -12, finalKey);
        const pw = 108, ph = 60;
        const s = Math.max(pw / img.width, ph / img.height);
        img.setScale(s);
        img.setCrop((img.width - pw / s) / 2, (img.height - ph / s) / 2, pw / s, ph / s);
        photo.add(img);
      } else {
        const fb = this.add.graphics();
        fb.fillStyle(PAL.sun, 1);
        fb.fillCircle(0, -12, 28);
        photo.add(fb);
      }
      const lbl = this.add.text(0, 32, name, {
        fontFamily: '"Caveat", cursive', fontSize: '13px', color: PAL_HEX.shadow,
        fontStyle: 'bold', align: 'center', wordWrap: { width: 110 }
      }).setOrigin(0.5);
      photo.add(lbl);
      this.world.add(photo);
      this.tweens.add({ targets: photo, y: py - 15, duration: 1200, yoyo: true, repeat: -1 });
      const onAct = () => {
        const d = Math.hypot(this.ale.x - photo.x, this.ale.y - photo.y);
        if (d > 60) return;
        Audio.camera();
        const flash = this.add.rectangle(0, 0, width, height, 0xffffff, 0).setOrigin(0).setScrollFactor(0).setDepth(2999);
        this.tweens.add({ targets: flash, alpha: 0.6, duration: 70, yoyo: true, onComplete: () => flash.destroy() });
        this.tweens.add({
          targets: photo, scale: 1.7, alpha: 0, duration: 500,
          onComplete: () => {
            photo.destroy();
            const state = Save.load();
            if (!state.finalPhotos) state.finalPhotos = [];
            if (!state.finalPhotos.includes(name)) state.finalPhotos.push(name);
            Save.save(state);
            this.inputSys.offAction(onAct);
            this.controlsEnabled = true;
            resolve();
          }
        });
      };
      this.inputSys.onAction(onAct);
      const hint = this.add.text(this.scale.width / 2, 140, '📸 FOTO DESBLOQUEADA: "' + name + '"', {
        fontFamily: '"Quicksand", sans-serif', fontSize: '16px', color: '#fff8e6',
        backgroundColor: '#3b2412dd', padding: { left: 8, right: 8, top: 4, bottom: 4 }, fontStyle: 'bold'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(2500);
      const proximityChecker = this.time.addEvent({
        delay: 80, loop: true, callback: () => {
          const d = Math.hypot(this.ale.x - photo.x, this.ale.y - photo.y);
          this.prompt.setPosition(this.ale.x, this.ale.y - 50).setVisible(d < 60);
        }
      });
      // cleanup once consumed
      const origResolve = resolve;
      resolve = (...args) => {
        proximityChecker.remove();
        hint.destroy();
        origResolve(...args);
      };
    });
  }

  _doEnding() {
    const state = Save.load();
    Save.finish(state);
    Audio.stopMusic();
    this.cameras.main.fadeOut(800, 255, 255, 255);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Ending');
    });
  }
}
