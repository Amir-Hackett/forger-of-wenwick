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

/** A ground shadow cast away from the light: to the right, or to the left on a Shadow fake. */
function paintShadow(ctx, o, type) {
  const w = type.w * o.s;
  const bottom = o.y + (type.h * o.s) / 2;
  ctx.save();
  ctx.fillStyle = 'rgba(30, 18, 10, 0.55)';
  ctx.beginPath();
  ctx.ellipse(o.x + o.shadow * w * 0.28, bottom - 2, w * 0.3, Math.max(3.5, 6 * o.s), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintObject(ctx, o) {
  const type = OBJECT_TYPES[o.type];
  if (o.shadow) paintShadow(ctx, o, type);
  ctx.save();
  ctx.translate(o.x, o.y);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.s * o.flip, o.s);
  setInkWidth(2.2 / o.s);
  type.paint(ctx, o);
  ctx.restore();
}
