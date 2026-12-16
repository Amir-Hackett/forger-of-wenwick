import { ellipse, inkFill, poly } from '../ink-brush.js';

export function paintSun(ctx, o) {
  for (let i = 0; i < o.count; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / o.count);
    poly(ctx, [-4, -20, 0, -30, 4, -20]);
    inkFill(ctx, o.color, 'plain', false);
    ctx.restore();
  }
  ellipse(ctx, 0, 0, 18, 18);
  inkFill(ctx, o.color);
}
