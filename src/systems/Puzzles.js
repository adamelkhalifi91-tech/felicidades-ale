// Reusable puzzle templates. Each returns a Promise that resolves when the puzzle is solved or skipped.
// All puzzles auto-show a "Saltar" button after ~30 seconds so the player is never blocked.
import { PAL, PAL_HEX } from './Palette.js';
import { makeButton, showToast } from './UI.js';
import { Audio } from './Audio.js';

const SKIP_AFTER_MS = 25000;

function veil(scene) {
  const { width, height } = scene.scale;
  const v = scene.add.rectangle(0, 0, width, height, 0x000000, 0.55).setOrigin(0).setDepth(3500).setScrollFactor(0);
  v.setInteractive();
  return v;
}

function panel(scene, w, h) {
  const { width, height } = scene.scale;
  const c = scene.add.container(width / 2, height / 2).setDepth(3501).setScrollFactor(0);
  const g = scene.add.graphics();
  g.fillStyle(PAL.paper, 1);
  g.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
  g.lineStyle(3, PAL.shadow, 0.8);
  g.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
  c.add(g);
  return c;
}

function withSkip(scene, container, onSkip, label) {
  const tmr = scene.time.delayedCall(SKIP_AFTER_MS, () => {
    if (!container.scene) return;
    const h = container.height || 380;
    const btn = makeButton(scene, 0, h / 2 - 30, label || 'Saltar', () => {
      onSkip();
    }, { width: 160, height: 40, color: PAL.coral, fontSize: 22 });
    container.add(btn);
  });
  container.once('destroy', () => tmr.remove(false));
}

function close(scene, ...objs) {
  objs.forEach(o => { try { o.destroy(); } catch {} });
}

// ============================================================
// SORT - click items in a target sequence
// ============================================================
export function puzzleSort(scene, title, items, hintLine, hintCb) {
  // items: [{label, color}] in correct order
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 380;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 30, title, {
      fontFamily: '"Caveat", cursive', fontSize: '28px', color: PAL_HEX.shadow, fontStyle: 'bold',
      wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    const order = scene.add.text(0, h / 2 - 130, 'Pulsa los objetos en este orden:\n' + items.map((x, i) => (i + 1) + '. ' + x.label).join('  '), {
      fontFamily: '"Quicksand", sans-serif', fontSize: '15px', color: PAL_HEX.shadow,
      align: 'center', wordWrap: { width: w - 40 }, lineSpacing: 4
    }).setOrigin(0.5, 0);
    c.add([t, order]);

    // shuffled items
    const shuf = items.map((it, i) => ({ ...it, idx: i })).sort(() => Math.random() - 0.5);
    const startX = -((shuf.length - 1) * 70) / 2;
    let next = 0;
    const tiles = [];
    shuf.forEach((it, i) => {
      const x = startX + i * 70;
      const y = -10;
      const g = scene.add.graphics();
      g.fillStyle(it.color, 1);
      g.fillRoundedRect(-28, -28, 56, 56, 10);
      g.lineStyle(2, PAL.shadow, 0.8);
      g.strokeRoundedRect(-28, -28, 56, 56, 10);
      const num = scene.add.text(0, 0, it.label, {
        fontFamily: '"Caveat", cursive', fontSize: '18px', color: '#fff8e6', fontStyle: 'bold'
      }).setOrigin(0.5);
      const tile = scene.add.container(x, y).add([g, num]);
      const hit = scene.add.rectangle(0, 0, 56, 56, 0xffffff, 0).setInteractive({ useHandCursor: true });
      tile.add(hit);
      hit.on('pointerdown', () => {
        if (it.idx === next) {
          Audio.click(660 + next * 60);
          tile.setAlpha(0.35);
          hit.disableInteractive();
          next++;
          if (next >= items.length) {
            Audio.success();
            scene.time.delayedCall(450, () => { close(scene, v, c); resolve(true); });
          }
        } else {
          Audio.fail();
          scene.tweens.add({ targets: tile, x: x + 8, duration: 60, yoyo: true, repeat: 3 });
          showToast(scene, hintLine || 'Ese no es el siguiente.');
          if (hintCb) hintCb();
        }
      });
      tile.height = 56;
      c.add(tile);
      tiles.push(tile);
    });

    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// SELECT - choose 1 correct option from N
// ============================================================
export function puzzleSelect(scene, title, options, correctIdx, opts = {}) {
  return new Promise(resolve => {
    const w = Math.min(560, scene.scale.width - 40);
    const optCount = options.length;
    const h = 200 + optCount * 60;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 30, title, {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow,
      fontStyle: 'bold', align: 'center', wordWrap: { width: w - 40 }
    }).setOrigin(0.5, 0);
    c.add(t);
    if (opts.subtitle) {
      const sub = scene.add.text(0, -h / 2 + 80, opts.subtitle, {
        fontFamily: '"Quicksand", sans-serif', fontSize: '15px', color: PAL_HEX.shadow,
        align: 'center', wordWrap: { width: w - 40 }, lineSpacing: 4
      }).setOrigin(0.5, 0);
      c.add(sub);
    }
    const startY = -h / 2 + (opts.subtitle ? 160 : 110);
    options.forEach((opt, i) => {
      const lbl = opt.label || opt;
      const isCorrect = i === correctIdx;
      const btn = makeButton(scene, 0, startY + i * 60, (opt.icon ? opt.icon + ' ' : '') + lbl, () => {
        if (isCorrect) {
          Audio.success();
          scene.time.delayedCall(350, () => { close(scene, v, c); resolve(true); });
        } else {
          Audio.fail();
          showToast(scene, opts.wrongToast || 'Esa no es.');
          if (opts.onWrong) opts.onWrong();
        }
      }, { width: w - 100, height: 48 });
      c.add(btn);
    });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// CODE LOCK - enter a sequence of numbers
// ============================================================
export function puzzleCodeLock(scene, title, code, subtitle) {
  return new Promise(resolve => {
    const w = Math.min(560, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 30, title, {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    if (subtitle) {
      const sub = scene.add.text(0, -h / 2 + 70, subtitle, {
        fontFamily: '"Quicksand", sans-serif', fontSize: '15px', color: PAL_HEX.shadow,
        align: 'center', wordWrap: { width: w - 40 }
      }).setOrigin(0.5, 0);
      c.add(sub);
    }
    const display = scene.add.text(0, -10, '_ '.repeat(code.length).trim(), {
      fontFamily: '"Caveat", cursive', fontSize: '44px', color: PAL_HEX.shadow,
      fontStyle: 'bold', letterSpacing: 8
    }).setOrigin(0.5);
    c.add(display);
    const entered = [];
    const refresh = () => {
      const parts = [];
      for (let i = 0; i < code.length; i++) parts.push(entered[i] != null ? entered[i] : '_');
      display.setText(parts.join('  '));
    };
    refresh();
    // 0-9 buttons in 2 rows
    const buttonW = 50;
    for (let i = 0; i < 10; i++) {
      const row = Math.floor(i / 5);
      const col = i % 5;
      const x = -130 + col * 60;
      const y = 70 + row * 60;
      const btn = makeButton(scene, x, y, String(i), () => {
        if (entered.length >= code.length) return;
        entered.push(i);
        Audio.click(440 + i * 30);
        refresh();
        if (entered.length === code.length) {
          const ok = entered.every((d, k) => d === Number(code[k]));
          if (ok) {
            Audio.success();
            scene.time.delayedCall(450, () => { close(scene, v, c); resolve(true); });
          } else {
            Audio.fail();
            showToast(scene, 'Código incorrecto. Vuelve a intentarlo.');
            entered.length = 0;
            refresh();
          }
        }
      }, { width: buttonW, height: 44, fontSize: 22 });
      c.add(btn);
    }
    const back = makeButton(scene, 180, 70, '←', () => {
      entered.pop();
      refresh();
    }, { width: 50, height: 44, color: PAL.coral, fontSize: 22 });
    c.add(back);
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// MEMORY ORDERS - listen, deliver
// ============================================================
export function puzzleMemoryOrders(scene, pedidos, wrongLine) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 480;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 20, 'Pedidos de la mañana', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);

    // Build a fixed shuffled menu of all pedido strings
    const menu = pedidos.map(p => p.pedido).slice().sort(() => Math.random() - 0.5);

    let idx = 0;
    let ready = false; // gates clicks until the order has been hidden
    const cliente = scene.add.text(0, -h / 2 + 60, '', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow
    }).setOrigin(0.5, 0);
    const sentence = scene.add.text(0, -h / 2 + 88, '', {
      fontFamily: '"Caveat", cursive', fontSize: '22px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    const progress = scene.add.text(0, -h / 2 + 130, '', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '12px', color: PAL_HEX.shadow
    }).setOrigin(0.5, 0);
    c.add([cliente, sentence, progress]);

    // Create buttons once - they stay interactive the whole time, gated by `ready`
    menu.forEach((m, i) => {
      const y = -h / 2 + 170 + i * 44;
      const btn = makeButton(scene, 0, y, m, () => {
        if (!ready) return;
        if (m === pedidos[idx].pedido) {
          Audio.success();
          ready = false;
          idx++;
          if (idx >= pedidos.length) {
            scene.time.delayedCall(300, () => { close(scene, v, c); resolve(true); });
          } else {
            advance();
          }
        } else {
          Audio.fail();
          if (wrongLine) showToast(scene, wrongLine.text || wrongLine);
        }
      }, { width: w - 80, height: 38, color: PAL.sun, fontSize: 18 });
      c.add(btn);
    });

    const advance = () => {
      ready = false;
      cliente.setText(pedidos[idx].cliente);
      sentence.setText(pedidos[idx].pedido);
      sentence.setAlpha(1);
      progress.setText('Memoriza el pedido…  ' + (idx + 1) + ' / ' + pedidos.length);
      scene.time.delayedCall(1800, () => {
        scene.tweens.add({
          targets: sentence, alpha: 0, duration: 400, onComplete: () => {
            sentence.setText('¿Cuál era?');
            sentence.setAlpha(1);
            progress.setText('Elige el pedido correcto.  ' + (idx + 1) + ' / ' + pedidos.length);
            ready = true;
          }
        });
      });
    };
    advance();
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// CHASE COIN - moving target, click to catch
// ============================================================
export function puzzleChaseCoin(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 420;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || '¡Atrapa la moneda!', {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    // play area
    const pw = w - 80; const ph = h - 130;
    const arena = scene.add.graphics();
    arena.fillStyle(PAL.cream, 1);
    arena.fillRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 12);
    arena.lineStyle(2, PAL.shadow, 0.6);
    arena.strokeRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 12);
    c.add(arena);
    // some "tables" obstacles
    for (let i = 0; i < 4; i++) {
      const x = -pw / 2 + 40 + Math.random() * (pw - 80);
      const y = -ph / 2 + 60 + Math.random() * (ph - 80);
      const obs = scene.add.rectangle(x, y, 50, 18, PAL.earth).setStrokeStyle(2, PAL.shadow);
      c.add(obs);
    }
    const coin = scene.add.container(0, 0);
    const coinCircle = scene.add.circle(0, 0, 16, PAL.sun);
    coinCircle.setStrokeStyle(2, PAL.shadow);
    const coinLbl = scene.add.text(0, 0, '€', { fontFamily: '"Caveat", cursive', fontSize: '22px', color: PAL_HEX.shadow, fontStyle: 'bold' }).setOrigin(0.5);
    coin.add([coinCircle, coinLbl]);
    c.add(coin);
    let vx = 3, vy = 2;
    const updater = () => {
      coin.x += vx; coin.y += vy;
      if (coin.x < -pw / 2 + 20 || coin.x > pw / 2 - 20) vx *= -1;
      if (coin.y < -ph / 2 + 50 || coin.y > ph / 2 + 30 - 20) vy *= -1;
    };
    const ev = scene.time.addEvent({ delay: 16, loop: true, callback: updater });
    coinCircle.setInteractive({ useHandCursor: true });
    coinCircle.on('pointerdown', () => {
      Audio.success();
      ev.remove();
      scene.tweens.add({ targets: coin, scale: 1.6, alpha: 0, duration: 250, onComplete: () => {
        close(scene, v, c); resolve(true);
      } });
    });
    c.height = h;
    withSkip(scene, c, () => { ev.remove(); close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// FLASHLIGHT MAZE - 4 levers, only the one with a sun works
// ============================================================
export function puzzleLightsLeverMaze(scene, title) {
  return new Promise(resolve => {
    let done = false;
    const finish = (val) => {
      if (done) return;
      done = true;
      close(scene, v, c);
      resolve(val);
    };
    const w = Math.min(620, scene.scale.width - 40);
    const h = 420;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Encuentra la palanca correcta', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    const sub = scene.add.text(0, -h / 2 + 60, 'La correcta tiene un pequeño sol.', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '15px', color: PAL_HEX.shadow
    }).setOrigin(0.5, 0);
    c.add(sub);
    // dark overlay (simple semi-transparent rect)
    const dark = scene.add.rectangle(0, 30, w - 60, h - 130, 0x000000, 0.55);
    c.add(dark);
    // levers
    const icons = ['☀', '✖', '✖', '✖'];
    const correctIdx = Math.floor(Math.random() * 4);
    [icons[0], icons[correctIdx]] = [icons[correctIdx], icons[0]];
    const xs = [-180, -60, 60, 180];
    const ys = [60, 60, 60, 60];
    icons.forEach((icon, i) => {
      const lv = scene.add.container(xs[i], ys[i]);
      const stick = scene.add.rectangle(0, 0, 14, 60, PAL.earth);
      const knob = scene.add.circle(0, -30, 14, PAL.coral);
      knob.setStrokeStyle(2, PAL.shadow);
      const plaque = scene.add.text(0, 36, icon, {
        fontFamily: '"Caveat", cursive', fontSize: '20px', color: '#fff8e6', fontStyle: 'bold'
      }).setOrigin(0.5);
      lv.add([stick, knob, plaque]);
      const hit = scene.add.rectangle(0, 0, 50, 100, 0xffffff, 0).setInteractive({ useHandCursor: true });
      lv.add(hit);
      hit.on('pointerdown', () => {
        if (done) return;
        if (icon === '☀') {
          Audio.success();
          // Brief brighten effect then close
          scene.tweens.add({
            targets: dark, alpha: 0, duration: 500,
            onComplete: () => finish(true)
          });
        } else {
          Audio.fail();
          scene.tweens.add({ targets: lv, x: xs[i] + 6, duration: 50, yoyo: true, repeat: 3 });
        }
      });
      c.add(lv);
    });
    c.height = h;
    withSkip(scene, c, () => finish(false));
  });
}

// ============================================================
// JIGSAW - drag pieces onto outlined slots
// ============================================================
export function puzzleJigsaw(scene, count, title, hintLine) {
  return new Promise(resolve => {
    const w = Math.min(640, scene.scale.width - 40);
    const h = 460;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Coloca las piezas', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    // table
    const tableW = w - 100, tableH = 160;
    const cols = Math.min(count, 5);
    const rows = Math.ceil(count / cols);
    const cellW = tableW / cols;
    const cellH = tableH / rows;
    const tableX = -tableW / 2;
    const tableY = -tableH / 2 + 10;
    const g = scene.add.graphics();
    g.fillStyle(PAL.earth, 0.4);
    g.fillRoundedRect(tableX, tableY, tableW, tableH, 10);
    g.lineStyle(2, PAL.shadow, 0.7);
    g.strokeRoundedRect(tableX, tableY, tableW, tableH, 10);
    c.add(g);
    // slots
    const slots = [];
    const colors = [PAL.coral, PAL.sun, PAL.leaf, PAL.sea, PAL.rose, PAL.peach, PAL.sky, PAL.forest, PAL.earth, PAL.spark];
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / cols);
      const cc = i % cols;
      const sx = tableX + cc * cellW + cellW / 2;
      const sy = tableY + r * cellH + cellH / 2;
      const slot = scene.add.rectangle(sx, sy, cellW - 12, cellH - 12, 0x000000, 0).setStrokeStyle(2, PAL.shadow, 0.5);
      c.add(slot);
      slots.push({ x: sx, y: sy, w: cellW - 12, h: cellH - 12, filled: false, idx: i });
    }
    // pieces - shuffled positions below the table
    let placed = 0;
    const pieceOrder = Array.from({ length: count }, (_, i) => i).sort(() => Math.random() - 0.5);
    pieceOrder.forEach((pIdx, i) => {
      const px = -tableW / 2 + 30 + (i % cols) * (cellW);
      const py = h / 2 - 80;
      const piece = scene.add.container(px, py);
      const pg = scene.add.graphics();
      pg.fillStyle(colors[pIdx % colors.length], 1);
      pg.fillRoundedRect(-(cellW - 16) / 2, -(cellH - 16) / 2, cellW - 16, cellH - 16, 8);
      pg.lineStyle(2, PAL.shadow, 0.7);
      pg.strokeRoundedRect(-(cellW - 16) / 2, -(cellH - 16) / 2, cellW - 16, cellH - 16, 8);
      piece.add(pg);
      const lbl = scene.add.text(0, 0, String(pIdx + 1), {
        fontFamily: '"Caveat", cursive', fontSize: '18px', color: '#fff8e6', fontStyle: 'bold'
      }).setOrigin(0.5);
      piece.add(lbl);
      const hit = scene.add.rectangle(0, 0, cellW - 16, cellH - 16, 0xffffff, 0).setInteractive({ draggable: true, useHandCursor: true });
      piece.add(hit);
      scene.input.setDraggable(hit);
      hit.on('drag', (p, dx, dy) => {
        // dx, dy are in world coords for the input target's parent; convert
        piece.x = p.x - scene.scale.width / 2;
        piece.y = p.y - scene.scale.height / 2;
      });
      hit.on('dragend', () => {
        const slot = slots[pIdx];
        if (slot.filled) return;
        const d = Math.hypot(piece.x - slot.x, piece.y - slot.y);
        if (d < 45) {
          piece.setPosition(slot.x, slot.y);
          slot.filled = true;
          hit.disableInteractive();
          Audio.click(660 + pIdx * 30);
          placed++;
          if (placed >= count) {
            Audio.success();
            scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
          }
        }
      });
      c.add(piece);
    });
    // hint after a while
    if (hintLine) {
      const tmr = scene.time.delayedCall(20000, () => showToast(scene, hintLine.text || hintLine));
      c.once('destroy', () => tmr.remove(false));
    }
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// PAIR - simple sync pulse minigame: press button when 2 markers align
// ============================================================
export function puzzleSync(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(560, scene.scale.width - 40);
    const h = 320;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Moveos en sincronía', {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow, fontStyle: 'bold',
      wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    const sub = scene.add.text(0, -h / 2 + 68, 'Pulsa cuando los dos círculos se toquen.', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '15px', color: PAL_HEX.shadow,
      align: 'center'
    }).setOrigin(0.5, 0);
    c.add(sub);
    const cA = scene.add.circle(-120, 30, 24, PAL.coral);
    cA.setStrokeStyle(2, PAL.shadow);
    const cB = scene.add.circle(120, 30, 24, PAL.sea);
    cB.setStrokeStyle(2, PAL.shadow);
    c.add([cA, cB]);
    let needed = 3;
    let prog = scene.add.text(0, -10, needed + ' aciertos', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    c.add(prog);
    let phase = 0;
    const updater = scene.time.addEvent({ delay: 16, loop: true, callback: () => {
      phase += 0.04;
      cA.x = Math.sin(phase) * 130;
      cB.x = -Math.sin(phase) * 130;
    }});
    const btn = makeButton(scene, 0, h / 2 - 50, 'AHORA', () => {
      if (Math.abs(cA.x - cB.x) < 40) {
        Audio.success();
        needed--;
        prog.setText(needed > 0 ? needed + ' aciertos' : '¡Listo!');
        if (needed <= 0) {
          updater.remove();
          scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
        }
      } else {
        Audio.fail();
        showToast(scene, '¡Casi! Espera al momento justo.');
      }
    }, { width: 220, height: 50, color: PAL.sun });
    c.add(btn);
    c.height = h;
    withSkip(scene, c, () => { updater.remove(); close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// EXAM - quick MCQ under loose timer (indulgent, no game over)
// ============================================================
export function puzzleExam(scene, title) {
  return new Promise(resolve => {
    const questions = [
      { q: '2 + 2 =', opts: ['3', '4', '5'], a: 1 },
      { q: 'Color del cielo en un día claro:', opts: ['Verde', 'Azul', 'Rojo'], a: 1 },
      { q: 'Capital de España:', opts: ['Madrid', 'Lisboa', 'París'], a: 0 }
    ];
    let idx = 0;
    const w = Math.min(560, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Examen', {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const qText = scene.add.text(0, -h / 2 + 80, '', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '18px', color: PAL_HEX.shadow,
      fontStyle: 'bold', align: 'center', wordWrap: { width: w - 40 }
    }).setOrigin(0.5, 0);
    c.add(qText);
    let optButtons = [];
    const renderQ = () => {
      optButtons.forEach(b => b.destroy());
      optButtons = [];
      if (idx >= questions.length) {
        Audio.success();
        scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
        return;
      }
      const q = questions[idx];
      qText.setText(q.q);
      q.opts.forEach((o, i) => {
        const btn = makeButton(scene, 0, -10 + i * 56, o, () => {
          if (i === q.a) {
            Audio.success();
            idx++;
            renderQ();
          } else {
            Audio.fail();
            showToast(scene, 'Respira. Vuelve a intentarlo.');
          }
        }, { width: w - 80, height: 44, color: PAL.sun });
        c.add(btn);
        optButtons.push(btn);
      });
    };
    renderQ();
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// SOKOBAN-LITE - push a box to a target
// ============================================================
export function puzzleSokoban(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(560, scene.scale.width - 40);
    const h = 380;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Empuja la caja al objetivo', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    // grid
    const grid = [
      [0,0,0,0,0,0],
      [0,1,0,0,0,0],
      [0,0,0,2,0,0],
      [0,0,0,0,0,0],
      [0,0,0,0,0,3]
    ];
    const cell = 40;
    const gw = grid[0].length * cell;
    const gh = grid.length * cell;
    const ox = -gw / 2;
    const oy = -gh / 2 + 20;
    let player = { r: 1, col: 1 };
    let box = { r: 2, col: 3 };
    const target = { r: 4, col: 5 };
    const bg = scene.add.graphics();
    bg.fillStyle(PAL.cream, 1);
    bg.fillRoundedRect(ox, oy, gw, gh, 8);
    bg.lineStyle(2, PAL.shadow, 0.5);
    bg.strokeRoundedRect(ox, oy, gw, gh, 8);
    c.add(bg);
    const tgt = scene.add.rectangle(ox + target.col * cell + cell / 2, oy + target.r * cell + cell / 2, cell - 6, cell - 6, PAL.sun, 0.6).setStrokeStyle(2, PAL.peach);
    c.add(tgt);
    const boxObj = scene.add.rectangle(0, 0, cell - 8, cell - 8, PAL.earth).setStrokeStyle(2, PAL.shadow);
    const pObj = scene.add.circle(0, 0, cell / 2 - 6, PAL.coral).setStrokeStyle(2, PAL.shadow);
    c.add([boxObj, pObj]);
    const refresh = () => {
      boxObj.setPosition(ox + box.col * cell + cell / 2, oy + box.r * cell + cell / 2);
      pObj.setPosition(ox + player.col * cell + cell / 2, oy + player.r * cell + cell / 2);
      if (box.r === target.r && box.col === target.col) {
        Audio.success();
        scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
      }
    };
    refresh();
    const tryMove = (dr, dc) => {
      const nr = player.r + dr, nc = player.col + dc;
      if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length) return;
      if (box.r === nr && box.col === nc) {
        const br = box.r + dr, bc = box.col + dc;
        if (br < 0 || bc < 0 || br >= grid.length || bc >= grid[0].length) return;
        box.r = br; box.col = bc;
      }
      player.r = nr; player.col = nc;
      Audio.click(440);
      refresh();
    };
    const mkBtn = (lx, ly, lbl, dr, dc) => {
      const b = makeButton(scene, lx, ly, lbl, () => tryMove(dr, dc), { width: 50, height: 44, fontSize: 22 });
      c.add(b);
    };
    mkBtn(-150, 110, '↑', -1, 0);
    mkBtn(-200, 150, '←', 0, -1);
    mkBtn(-150, 150, '↓', 1, 0);
    mkBtn(-100, 150, '→', 0, 1);
    // also keyboard
    const kb = scene.input.keyboard;
    const keyHandler = (e) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') tryMove(-1, 0);
      else if (e.code === 'ArrowDown' || e.code === 'KeyS') tryMove(1, 0);
      else if (e.code === 'ArrowLeft' || e.code === 'KeyA') tryMove(0, -1);
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') tryMove(0, 1);
    };
    if (kb) kb.on('keydown', keyHandler);
    c.once('destroy', () => { if (kb) kb.off('keydown', keyHandler); });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// SEQUENCE LIGHTS - light up icons in the correct order (used by playa final)
// ============================================================
export function puzzleSequenceLights(scene, title, items) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Enciende los recuerdos en orden', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow,
      fontStyle: 'bold', wordWrap: { width: w - 40 }, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(t);
    const sub = scene.add.text(0, -h / 2 + 64, 'Orden:\n' + items.map((s, i) => (i + 1) + '. ' + s).join('  ·  '), {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow,
      align: 'center', wordWrap: { width: w - 40 }, lineSpacing: 4
    }).setOrigin(0.5, 0);
    c.add(sub);
    // shuffled buttons
    const shuf = items.map((it, i) => ({ label: it, idx: i })).sort(() => Math.random() - 0.5);
    let next = 0;
    const xs = shuf.map((_, i) => -((shuf.length - 1) * 100) / 2 + i * 100);
    shuf.forEach((it, i) => {
      const x = xs[i];
      const y = 50;
      const lampOff = PAL.earth;
      const lampOn = PAL.sun;
      const cir = scene.add.circle(x, y, 28, lampOff).setStrokeStyle(2, PAL.shadow);
      const lbl = scene.add.text(x, y + 50, it.label, {
        fontFamily: '"Caveat", cursive', fontSize: '14px', color: PAL_HEX.shadow,
        fontStyle: 'bold', wordWrap: { width: 90 }, align: 'center'
      }).setOrigin(0.5, 0);
      cir.setInteractive({ useHandCursor: true });
      cir.on('pointerdown', () => {
        if (it.idx === next) {
          Audio.click(440 + next * 80);
          cir.setFillStyle(lampOn);
          next++;
          if (next >= items.length) {
            Audio.success();
            scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
          }
        } else {
          Audio.fail();
          showToast(scene, 'Ese no toca todavía.');
        }
      });
      c.add([cir, lbl]);
    });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// COOPERATION - two halves, complete both
// ============================================================
export function puzzleCooperation(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Proyecto en equipo', {
      fontFamily: '"Caveat", cursive', fontSize: '26px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const sub = scene.add.text(0, -h / 2 + 64, 'Pulsa los dos botones a la vez.', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(sub);
    let aDown = false, bDown = false, holdStart = 0;
    const bar = scene.add.graphics();
    let progress = 0;
    const drawBar = () => {
      bar.clear();
      bar.fillStyle(PAL.cream, 1);
      bar.fillRoundedRect(-180, 0, 360, 16, 8);
      bar.fillStyle(PAL.sun, 1);
      bar.fillRoundedRect(-180, 0, 360 * progress, 16, 8);
      bar.lineStyle(2, PAL.shadow, 0.7);
      bar.strokeRoundedRect(-180, 0, 360, 16, 8);
    };
    c.add(bar); drawBar();
    const mk = (x, label, color, isA) => {
      const b = makeButton(scene, x, 80, label, () => {}, { width: 200, height: 80, color, fontSize: 26 });
      const hit = b.list[b.list.length - 1];
      hit.on('pointerdown', () => { isA ? (aDown = true) : (bDown = true); });
      hit.on('pointerup', () => { isA ? (aDown = false) : (bDown = false); });
      hit.on('pointerout', () => { isA ? (aDown = false) : (bDown = false); });
      c.add(b);
    };
    mk(-110, 'Alejandra', PAL.coral, true);
    mk(110, 'Marwa', PAL.sea, false);
    const upd = scene.time.addEvent({ delay: 16, loop: true, callback: () => {
      if (aDown && bDown) {
        progress = Math.min(1, progress + 0.012);
        drawBar();
        if (progress >= 1) {
          upd.remove();
          Audio.success();
          scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
        }
      } else {
        progress = Math.max(0, progress - 0.004);
        drawBar();
      }
    } });
    c.height = h;
    withSkip(scene, c, () => { upd.remove(); close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// CHANNEL FLIP - find the channel showing the school
// ============================================================
export function puzzleTvChannels(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(520, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Encuentra el canal del colegio', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow,
      fontStyle: 'bold', align: 'center', wordWrap: { width: w - 40 }
    }).setOrigin(0.5, 0);
    c.add(t);
    const screen = scene.add.graphics();
    const drawChan = (ch) => {
      screen.clear();
      screen.fillStyle(PAL.shadow, 1);
      screen.fillRoundedRect(-140, -60, 280, 160, 10);
      screen.lineStyle(3, PAL.earth, 1);
      screen.strokeRoundedRect(-140, -60, 280, 160, 10);
      if (ch === 0) { // school
        screen.fillStyle(PAL.cream, 1); screen.fillRect(-130, 60, 260, 30);
        screen.fillStyle(PAL.coral, 1); screen.fillRect(-90, -40, 180, 100);
        screen.fillStyle(PAL.sun, 1); screen.fillRect(-60, -20, 60, 60);
        screen.fillStyle(PAL.sun, 1); screen.fillRect(20, -20, 60, 60);
      } else if (ch === 1) {
        screen.fillStyle(PAL.sky, 1); screen.fillRect(-130, -50, 260, 140);
        screen.fillStyle(PAL.sun, 1); screen.fillCircle(80, -10, 18);
      } else if (ch === 2) {
        screen.fillStyle(PAL.sea, 1); screen.fillRect(-130, -50, 260, 140);
        for (let i = 0; i < 8; i++) {
          screen.fillStyle(PAL.cream, 0.6);
          screen.fillCircle(-100 + i * 28, 60, 6);
        }
      } else if (ch === 3) {
        screen.fillStyle(PAL.coral, 1); screen.fillRect(-130, -50, 260, 140);
        screen.fillStyle(PAL.cream, 0.5);
        for (let i = -120; i < 130; i += 12) screen.fillRect(i, -40, 6, 120);
      }
    };
    c.add(screen);
    let ch = 1;
    drawChan(ch);
    const label = scene.add.text(0, 120, 'Canal ' + (ch + 1), {
      fontFamily: '"Caveat", cursive', fontSize: '20px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5);
    c.add(label);
    const prev = makeButton(scene, -90, 160, '←', () => { ch = (ch + 3) % 4; drawChan(ch); label.setText('Canal ' + (ch + 1)); Audio.click(); }, { width: 60, height: 40 });
    const next = makeButton(scene, 90, 160, '→', () => { ch = (ch + 1) % 4; drawChan(ch); label.setText('Canal ' + (ch + 1)); Audio.click(); }, { width: 60, height: 40 });
    const pick = makeButton(scene, 0, 160, 'Elegir', () => {
      if (ch === 0) {
        Audio.success();
        scene.time.delayedCall(350, () => { close(scene, v, c); resolve(true); });
      } else {
        Audio.fail();
        showToast(scene, 'No es ese canal.');
      }
    }, { width: 100, height: 40, color: PAL.sun });
    c.add([prev, next, pick]);
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// CART CIRCUIT - timed avoid obstacles
// ============================================================
export function puzzleCartCircuit(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 420;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Circuito con el carrito', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const sub = scene.add.text(0, -h / 2 + 60, 'Mueve el carrito a la meta sin chocar.', {
      fontFamily: '"Quicksand", sans-serif', fontSize: '14px', color: PAL_HEX.shadow, align: 'center'
    }).setOrigin(0.5, 0);
    c.add(sub);
    const pw = w - 80, ph = h - 140;
    const arena = scene.add.graphics();
    arena.fillStyle(PAL.cream, 1);
    arena.fillRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 10);
    arena.lineStyle(2, PAL.shadow, 0.6);
    arena.strokeRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 10);
    c.add(arena);
    const goal = scene.add.rectangle(pw / 2 - 30, ph / 2, 30, 60, PAL.sun, 0.6).setStrokeStyle(2, PAL.peach);
    c.add(goal);
    const obstacles = [];
    for (let i = 0; i < 5; i++) {
      const o = scene.add.rectangle(-pw / 4 + i * 60, -ph / 4 + (i % 2) * 80, 24, 60, PAL.coral).setStrokeStyle(2, PAL.shadow);
      obstacles.push({ o, vy: (i % 2 ? 1 : -1) * (1 + Math.random()) });
      c.add(o);
    }
    const cart = scene.add.container(-pw / 2 + 30, 30);
    const cartBody = scene.add.rectangle(0, 0, 36, 24, PAL.peach).setStrokeStyle(2, PAL.shadow);
    cart.add(cartBody);
    c.add(cart);
    const updater = scene.time.addEvent({ delay: 16, loop: true, callback: () => {
      obstacles.forEach(({ o }, i) => {
        o.y += obstacles[i].vy;
        if (o.y < -ph / 2 + 40 || o.y > ph / 2 + 30 - 30) obstacles[i].vy *= -1;
      });
      // collision
      for (const { o } of obstacles) {
        const dx = Math.abs(cart.x - o.x);
        const dy = Math.abs(cart.y - o.y);
        if (dx < 24 && dy < 38) {
          // bounce back gently
          cart.x = Math.max(-pw / 2 + 30, cart.x - 6);
          Audio.fail();
        }
      }
      if (cart.x > pw / 2 - 40 && Math.abs(cart.y - ph / 2) < 40) {
        updater.remove();
        Audio.success();
        scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
      }
    } });
    // controls
    const kb = scene.input.keyboard;
    const move = (dx, dy) => {
      cart.x = Phaser.Math.Clamp(cart.x + dx, -pw / 2 + 20, pw / 2 - 20);
      cart.y = Phaser.Math.Clamp(cart.y + dy, -ph / 2 + 50, ph / 2 + 30 - 20);
    };
    const keyHandler = (e) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') move(0, -8);
      else if (e.code === 'ArrowDown' || e.code === 'KeyS') move(0, 8);
      else if (e.code === 'ArrowLeft' || e.code === 'KeyA') move(-8, 0);
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') move(8, 0);
    };
    if (kb) kb.on('keydown', keyHandler);
    // touch buttons
    const tx = -pw / 2 + 30;
    const ty = ph / 2 + 50;
    const mkB = (x, y, lbl, dx, dy) => {
      const b = makeButton(scene, x, y, lbl, () => move(dx, dy), { width: 44, height: 36, fontSize: 18 });
      c.add(b);
    };
    mkB(tx, ty, '↑', 0, -10);
    mkB(tx - 50, ty + 40, '←', -10, 0);
    mkB(tx, ty + 40, '↓', 0, 10);
    mkB(tx + 50, ty + 40, '→', 10, 0);
    c.once('destroy', () => { if (kb) kb.off('keydown', keyHandler); updater.remove(); });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// STEALTH - avoid moving NPC, reach the other side
// ============================================================
export function puzzleStealth(scene, title, guardLine) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 420;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Cruza sin que te vean', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const pw = w - 80, ph = h - 130;
    const arena = scene.add.graphics();
    arena.fillStyle(PAL.cream, 1);
    arena.fillRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 10);
    arena.lineStyle(2, PAL.shadow, 0.6);
    arena.strokeRoundedRect(-pw / 2, -ph / 2 + 30, pw, ph, 10);
    c.add(arena);
    const goal = scene.add.rectangle(pw / 2 - 30, 30, 30, 60, PAL.sun, 0.6).setStrokeStyle(2, PAL.peach);
    c.add(goal);
    const guard = scene.add.container(0, -ph / 2 + 60);
    const guardCircle = scene.add.circle(0, 0, 16, PAL.sea).setStrokeStyle(2, PAL.shadow);
    const guardEye = scene.add.triangle(0, 30, -40, 60, 40, 60, 0, 0, PAL.sun, 0.35);
    guard.add([guardEye, guardCircle]);
    c.add(guard);
    const me = scene.add.container(-pw / 2 + 30, 30);
    const meCircle = scene.add.circle(0, 0, 14, PAL.coral).setStrokeStyle(2, PAL.shadow);
    me.add(meCircle);
    c.add(me);
    let vx = 2;
    const updater = scene.time.addEvent({ delay: 16, loop: true, callback: () => {
      guard.x += vx;
      if (guard.x < -pw / 2 + 30 || guard.x > pw / 2 - 30) vx *= -1;
      // detection: if me is inside the cone area (in front of guard within 60px below)
      const dx = me.x - guard.x;
      const dy = me.y - guard.y;
      if (Math.abs(dx) < 40 && dy > 0 && dy < 90) {
        showToast(scene, guardLine || '¡Te han visto! Vuelve a intentarlo.');
        Audio.fail();
        me.setPosition(-pw / 2 + 30, 30);
      }
      if (me.x > pw / 2 - 40 && Math.abs(me.y - 30) < 30) {
        updater.remove();
        Audio.success();
        scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
      }
    } });
    const move = (dx, dy) => {
      me.x = Phaser.Math.Clamp(me.x + dx, -pw / 2 + 20, pw / 2 - 20);
      me.y = Phaser.Math.Clamp(me.y + dy, -ph / 2 + 50, ph / 2 + 30 - 20);
    };
    const kb = scene.input.keyboard;
    const keyHandler = (e) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') move(0, -8);
      else if (e.code === 'ArrowDown' || e.code === 'KeyS') move(0, 8);
      else if (e.code === 'ArrowLeft' || e.code === 'KeyA') move(-8, 0);
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') move(8, 0);
    };
    if (kb) kb.on('keydown', keyHandler);
    const tx = -pw / 2 + 30, ty = ph / 2 + 50;
    const mkB = (x, y, lbl, dx, dy) => {
      const b = makeButton(scene, x, y, lbl, () => move(dx, dy), { width: 44, height: 36, fontSize: 18 });
      c.add(b);
    };
    mkB(tx, ty, '↑', 0, -10);
    mkB(tx - 50, ty + 40, '←', -10, 0);
    mkB(tx, ty + 40, '↓', 0, 10);
    mkB(tx + 50, ty + 40, '→', 10, 0);
    c.once('destroy', () => { if (kb) kb.off('keydown', keyHandler); updater.remove(); });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// MAP CONNECT - drag lines between matching dots
// ============================================================
export function puzzleMapConnect(scene, title) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 380;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Conecta los pasillos', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const pairs = [
      { a: { x: -180, y: 20 }, b: { x: 180, y: 80 }, color: PAL.coral },
      { a: { x: -180, y: 80 }, b: { x: 180, y: -20 }, color: PAL.sea },
      { a: { x: -180, y: -20 }, b: { x: 180, y: 20 }, color: PAL.leaf }
    ];
    let solved = 0;
    let drawing = null;
    const g = scene.add.graphics();
    c.add(g);
    pairs.forEach((p, i) => {
      p.solved = false;
      const da = scene.add.circle(p.a.x, p.a.y, 14, p.color).setStrokeStyle(2, PAL.shadow);
      const db = scene.add.circle(p.b.x, p.b.y, 14, p.color).setStrokeStyle(2, PAL.shadow);
      c.add([da, db]);
      da.setInteractive({ useHandCursor: true });
      da.on('pointerdown', () => { drawing = { pair: p, from: 'a' }; });
      db.setInteractive({ useHandCursor: true });
      db.on('pointerdown', () => { drawing = { pair: p, from: 'b' }; });
    });
    const onMove = (p) => {
      if (!drawing) return;
      const lx = p.x - scene.scale.width / 2;
      const ly = p.y - scene.scale.height / 2;
      g.clear();
      // draw permanent
      pairs.forEach(pp => {
        if (pp.solved) {
          g.lineStyle(4, pp.color, 0.9);
          g.lineBetween(pp.a.x, pp.a.y, pp.b.x, pp.b.y);
        }
      });
      // draw current
      g.lineStyle(3, drawing.pair.color, 0.7);
      const from = drawing.from === 'a' ? drawing.pair.a : drawing.pair.b;
      g.lineBetween(from.x, from.y, lx, ly);
    };
    const onUp = (p) => {
      if (!drawing) return;
      const lx = p.x - scene.scale.width / 2;
      const ly = p.y - scene.scale.height / 2;
      const target = drawing.from === 'a' ? drawing.pair.b : drawing.pair.a;
      if (Math.hypot(lx - target.x, ly - target.y) < 24) {
        drawing.pair.solved = true;
        solved++;
        Audio.click();
        if (solved >= pairs.length) {
          Audio.success();
          // final draw
          g.clear();
          pairs.forEach(pp => { g.lineStyle(4, pp.color, 0.9); g.lineBetween(pp.a.x, pp.a.y, pp.b.x, pp.b.y); });
          scene.time.delayedCall(400, () => { close(scene, v, c); resolve(true); });
        }
      } else {
        Audio.fail();
      }
      drawing = null;
      // redraw permanents
      g.clear();
      pairs.forEach(pp => { if (pp.solved) { g.lineStyle(4, pp.color, 0.9); g.lineBetween(pp.a.x, pp.a.y, pp.b.x, pp.b.y); } });
    };
    scene.input.on('pointermove', onMove);
    scene.input.on('pointerup', onUp);
    c.once('destroy', () => { scene.input.off('pointermove', onMove); scene.input.off('pointerup', onUp); });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}

// ============================================================
// FIND - find correct item from a shuffled set of clickables
// ============================================================
export function puzzleFindCorrect(scene, title, options, correctIdx) {
  return new Promise(resolve => {
    const w = Math.min(620, scene.scale.width - 40);
    const h = 360;
    const v = veil(scene);
    const c = panel(scene, w, h);
    const t = scene.add.text(0, -h / 2 + 24, title || 'Encuentra el correcto', {
      fontFamily: '"Caveat", cursive', fontSize: '24px', color: PAL_HEX.shadow, fontStyle: 'bold'
    }).setOrigin(0.5, 0);
    c.add(t);
    const cols = Math.min(options.length, 6);
    const rows = Math.ceil(options.length / cols);
    const sw = 70, sh = 70;
    const startX = -((cols - 1) * sw) / 2;
    const startY = -((rows - 1) * sh) / 2 + 10;
    options.forEach((opt, i) => {
      const cc = i % cols, rr = Math.floor(i / cols);
      const x = startX + cc * sw, y = startY + rr * sh;
      const icon = scene.add.text(x, y, opt, { fontFamily: '"Quicksand", sans-serif', fontSize: '32px' }).setOrigin(0.5);
      const hit = scene.add.rectangle(x, y, 56, 56, 0xffffff, 0).setInteractive({ useHandCursor: true });
      hit.on('pointerdown', () => {
        if (i === correctIdx) {
          Audio.success();
          scene.tweens.add({ targets: icon, scale: 1.6, duration: 300, onComplete: () => { close(scene, v, c); resolve(true); } });
        } else {
          Audio.fail();
          scene.tweens.add({ targets: icon, x: x + 6, duration: 50, yoyo: true, repeat: 3 });
        }
      });
      c.add([icon, hit]);
    });
    c.height = h;
    withSkip(scene, c, () => { close(scene, v, c); resolve(false); });
  });
}
