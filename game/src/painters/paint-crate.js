import { inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintCrate(ctx, o) {
  roundRect(ctx, -18, -16, 36, 32, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(-18, -16);
  ctx.lineTo(18, 16);
  if (o.variant === 1) {
    ctx.moveTo(18, -16);
    ctx.lineTo(-18, 16);
  }
  inkLine(ctx, 0.9);
}
