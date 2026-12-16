import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, poly, roundRect, tint } from '../ink-brush.js';

export function paintStall(ctx, o) {
  roundRect(ctx, -44, -8, 6, 53, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, 38, -8, 6, 53, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, -48, 15, 96, 30, 3);
  inkFill(ctx, tint(SWATCH.bark, 0.25));
  poly(ctx, [-50, -10, -40, -45, 40, -45, 50, -10]);
  inkFill(ctx, o.color, o.pattern);
  for (let i = 0; i < 5; i += 1) {
    ellipse(ctx, -30 + i * 15, -8, 8, 6);
    inkFill(ctx, i % 2 ? SWATCH.cream : o.color, 'plain', false);
  }
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -36 + i * 13, 10, 6, 6);
    inkFill(ctx, i % 2 ? SWATCH.gold : o.color2, 'plain', false);
  }
}
