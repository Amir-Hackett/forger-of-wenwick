import { SWATCH } from '../wenwick-palette.js';
import { inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

export function paintWell(ctx, o) {
  roundRect(ctx, -24, -26, 4, 40, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, 20, -26, 4, 40, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  poly(ctx, [-30, -24, 0, -35, 30, -24]);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(0, o.variant === 1 ? 2 : -6);
  inkLine(ctx, 0.6);
  roundRect(ctx, -27, 10, 54, 25, 4);
  inkFill(ctx, '#a89c8c', 'checks');
  if (o.variant === 1) roundRect(ctx, 14, 2, 10, 9, 2);
  else roundRect(ctx, -5, -6, 10, 9, 2);
  inkFill(ctx, o.color2, 'plain', false);
}
