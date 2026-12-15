// Paints one panel of a painting: the scene's backdrop, then each object in order with its
// position, scale, facing and tilt, all in the same ink weight.
import { BACKDROPS } from './scene-backdrops.js';
import { OBJECT_TYPES } from './object-types.js';
import { setInkWidth } from './ink-brush.js';
import { SCENE } from './board-layout.js';

export function paintScene(ctx, sceneKey, objects) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, SCENE.width, SCENE.height);
  ctx.clip();
  BACKDROPS[sceneKey](ctx);
  for (const o of objects) paintObject(ctx, o);
  ctx.restore();
}

export function paintObject(ctx, o) {
  const type = OBJECT_TYPES[o.type];
  ctx.save();
  ctx.translate(o.x, o.y);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.s * o.flip, o.s);
  setInkWidth(2.2 / o.s);
  type.paint(ctx, o);
  ctx.restore();
}
