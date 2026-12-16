import { OBJECT_TYPES } from './object-types.js';
import { setInkWidth } from './ink-brush.js';
import { SCENE } from './board-layout.js';

export function paintScene(ctx, scene, objects) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, SCENE.width, SCENE.height);
  ctx.clip();
  scene.backdrop(ctx);
  for (const o of objects) paintObject(ctx, o);
  if (scene.foreground) scene.foreground(ctx);
  paintVarnish(ctx);
  ctx.restore();
}

function paintVarnish(ctx) {
  const cx = SCENE.width / 2;
  const cy = SCENE.height / 2;
  const g = ctx.createRadialGradient(cx, cy, SCENE.height * 0.35, cx, cy, SCENE.width * 0.62);
  g.addColorStop(0, 'rgba(255, 226, 160, 0.05)');
  g.addColorStop(1, 'rgba(60, 32, 12, 0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);
}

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
