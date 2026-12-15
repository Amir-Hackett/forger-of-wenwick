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
  paintVarnish(ctx);
  ctx.restore();
}

/** An old-varnish glow, warm at the centre and darker at the edges, the same on both panels. */
function paintVarnish(ctx) {
  const cx = SCENE.width / 2;
  const cy = SCENE.height / 2;
  const g = ctx.createRadialGradient(cx, cy, SCENE.height * 0.35, cx, cy, SCENE.width * 0.62);
  g.addColorStop(0, 'rgba(255, 226, 160, 0.05)');
  g.addColorStop(1, 'rgba(60, 32, 12, 0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);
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
