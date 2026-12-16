import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, poly, roundRect } from '../ink-brush.js';

export function paintWindmill(ctx, o) {
  poly(ctx, [-22, 65, -14, -20, 14, -20, 22, 65]);
  inkFill(ctx, o.color);
  poly(ctx, [-18, -18, 0, -38, 18, -18]);
  inkFill(ctx, o.color2);
  roundRect(ctx, -6, 45, 12, 20, 2);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, -5, 10, 10, 12, 4);
  inkFill(ctx, '#2f3d55', 'plain', false);
  for (let i = 0; i < o.count; i += 1) {
    ctx.save();
    ctx.translate(0, -30);
    ctx.rotate(o.blade + (i * Math.PI * 2) / o.count);
    roundRect(ctx, -5, -36, 10, 34, 2);
    inkFill(ctx, SWATCH.cream, o.pattern, false);
    ctx.restore();
  }
  ellipse(ctx, 0, -30, 4, 4);
  inkFill(ctx, SWATCH.bark, 'plain', false);
}
