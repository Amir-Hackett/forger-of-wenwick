// Each panel's painting is painted once into an off-screen canvas and re-painted only when the
// Forger hangs a new fake, so a frame just copies two pictures and draws the marks over them.
import { SCENE } from './board-layout.js';
import { paintScene } from './scene-painter.js';

const cache = { left: null, right: null, quality: 0 };

function paintInto(canvas, quality, sceneKey, objects) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(quality, 0, 0, quality, 0, 0);
  ctx.clearRect(0, 0, SCENE.width, SCENE.height);
  paintScene(ctx, sceneKey, objects);
}

export function panelCanvases(state, quality) {
  if (!cache.left || cache.quality !== quality) {
    for (const side of ['left', 'right']) {
      cache[side] = document.createElement('canvas');
      cache[side].width = SCENE.width * quality;
      cache[side].height = SCENE.height * quality;
    }
    cache.quality = quality;
    state.panelsDirty = true;
  }
  if (state.panelsDirty) {
    const key = state.set.rung.scene.key;
    paintInto(cache.left, quality, key, state.set.panels.original);
    paintInto(cache.right, quality, key, state.set.panels.copy);
    state.panelsDirty = false;
  }
  return cache;
}
