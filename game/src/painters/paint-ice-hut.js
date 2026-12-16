import { SWATCH } from '../wenwick-palette.js';
import { inkFill, poly, roundRect } from '../ink-brush.js';

export function paintHut(ctx, o) {
  roundRect(ctx, -24, -5, 48, 30, 2);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [-28, -3, 0, -25, 28, -3]);
  inkFill(ctx, SWATCH.snow);
  roundRect(ctx, o.variant === 1 ? 6 : -16, 3, 10, 10, 1);
  inkFill(ctx, '#ffd86b', 'plain', false);
  roundRect(ctx, -4, 8, 9, 17, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
}
