import { PAL } from './Palette.js';

// Mapping literal photo titles -> texture keys.
// Actual files live under /assets/photos/. The BootScene loader tries both .jpg and .png
// and silently skips any that are missing (so the game runs with zero photos too).
export const PHOTOS = [
  { key: 'primer-dia',              title: 'El primer día' },
  { key: 'siempre-juntas',          title: 'Siempre juntas' },
  { key: 'sabados-bar',             title: 'Los sábados en el bar' },
  { key: 'compras-cole',            title: 'Las compras después del cole' },
  { key: 'trayectos-juntas',        title: 'Los trayectos juntas' },
  { key: 'veranos-infinitos',       title: 'Los veranos infinitos' },
  { key: 'donde-siempre-volviamos', title: 'Donde siempre volvíamos' },
  { key: 'nada-nos-separaba',       title: 'Nada nos separaba' },
  { key: 'pase-lo-que-pase',        title: 'Pase lo que pase' },
  { key: 'final-primer-dia-amistad', title: 'Primer día de amistad' },
  { key: 'final-siempre-juntas',     title: 'Siempre juntas' }, // same title as memory 2, different key
  { key: 'final-bar-sabados',        title: 'Bar de los sábados' },
  { key: 'final-trayectos-juntas',   title: 'Trayectos juntas' },
  { key: 'final-casa-cotidianos',    title: 'Casa / recuerdos cotidianos' }
];

// Priorities: for chapter 10 photos with the same title as a memory, the chapter 10
// key wins when queried in ch10 context via keyForFinalPhoto().
export function keyForMemoryTitle(title) {
  const rec = PHOTOS.find(p => p.title === title && !p.key.startsWith('final-'));
  return rec ? rec.key : null;
}
export function keyForFinalPhoto(title) {
  const rec = PHOTOS.find(p => p.title === title && p.key.startsWith('final-'));
  return rec ? rec.key : keyForMemoryTitle(title);
}

// Preload all photos in a scene loader. Uses .jpg first then .png; each is optional.
export function preloadPhotos(scene) {
  // We install a listener that silently ignores missing files so the loader doesn't fail.
  scene.load.on('loaderror', (file) => {
    // just log at debug; we do NOT want to spam the console
    // console.debug('photo not found:', file.key);
  });
  for (const p of PHOTOS) {
    // Try jpg first
    scene.load.image(p.key, 'assets/photos/' + p.key + '.jpg');
    // Also try png under a fallback key; when jpg fails and png succeeds, only png key is present
    scene.load.image(p.key + '__png', 'assets/photos/' + p.key + '.png');
  }
}

// Returns the texture key that actually loaded (jpg preferred), or null.
export function resolveTextureKey(scene, key) {
  if (!key) return null;
  if (scene.textures.exists(key)) {
    const tex = scene.textures.get(key);
    if (tex && tex.source && tex.source[0] && tex.source[0].width > 1) return key;
  }
  const alt = key + '__png';
  if (scene.textures.exists(alt)) {
    const tex = scene.textures.get(alt);
    if (tex && tex.source && tex.source[0] && tex.source[0].width > 1) return alt;
  }
  return null;
}

// Draws a "polaroid" photo card at (x, y) sized (w x h). Uses real photo if available,
// otherwise draws the procedural landscape (sky/sun/leaf) fallback.
// Returns a container to add to the parent scene/container.
export function drawPhoto(scene, x, y, w, h, key, opts = {}) {
  const c = scene.add.container(x, y);
  const border = opts.border !== false;
  const paddingTop = opts.paddingTop != null ? opts.paddingTop : 8;
  const paddingSide = opts.paddingSide != null ? opts.paddingSide : 8;
  const photoH = opts.photoH != null ? opts.photoH : (h - 20);
  const bg = scene.add.graphics();
  bg.fillStyle(0xffffff, 1);
  bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
  if (border) {
    bg.lineStyle(2, PAL.shadow, 0.6);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
  }
  c.add(bg);

  const resolved = resolveTextureKey(scene, key);
  if (resolved) {
    const img = scene.add.image(0, -h / 2 + paddingTop + photoH / 2, resolved);
    // Cover-fit into the photo slot
    const targetW = w - paddingSide * 2;
    const targetH = photoH;
    const src = img.width;
    const dst = img.height;
    if (src && dst) {
      const scale = Math.max(targetW / src, targetH / dst);
      img.setScale(scale);
    }
    // Clip via a mask rectangle
    const maskShape = scene.make.graphics({ x: 0, y: 0, add: false });
    maskShape.fillStyle(0xffffff, 1);
    // Mask coords are in world/scene space, so we need to move the mask when the container moves.
    // Simpler: use setCrop on the image.
    img.setCrop(
      (img.width - targetW / img.scaleX) / 2,
      (img.height - targetH / img.scaleY) / 2,
      targetW / img.scaleX,
      targetH / img.scaleY
    );
    c.add(img);
  } else {
    // Procedural warm fallback
    const g = scene.add.graphics();
    const px = -w / 2 + paddingSide;
    const py = -h / 2 + paddingTop;
    const pw = w - paddingSide * 2;
    const ph = photoH;
    g.fillStyle(PAL.sky, 1);
    g.fillRect(px, py, pw, ph);
    g.fillStyle(PAL.sun, 1);
    g.fillCircle(px + pw * 0.78, py + ph * 0.28, Math.min(pw, ph) * 0.12);
    g.fillStyle(PAL.leaf, 1);
    g.fillTriangle(px, py + ph, px + pw, py + ph, px + pw / 2, py + ph * 0.35);
    g.lineStyle(2, PAL.shadow, 0.4);
    g.strokeRect(px, py, pw, ph);
    c.add(g);
  }
  return c;
}
