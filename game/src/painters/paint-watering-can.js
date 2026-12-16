import { inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

export function paintWateringCan(ctx, o) {
  roundRect(ctx, -14, -10, 26, 26, 3);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [12, 6, 26, -12, 28, -9, 14, 12]);
  inkFill(ctx, o.color, 'plain', false);
  ctx.beginPath();
  ctx.arc(-14, 2, 8, Math.PI * 0.5, Math.PI * 1.5);
  inkLine(ctx, 1.3);
}
