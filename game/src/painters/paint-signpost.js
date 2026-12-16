import { SWATCH } from '../wenwick-palette.js';
import { inkFill, poly, roundRect } from '../ink-brush.js';

export function paintSignpost(ctx, o) {
  roundRect(ctx, -3, -20, 6, 52, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  poly(ctx, [-18, -28, 14, -28, 22, -21, 14, -14, -18, -14]);
  inkFill(ctx, o.color, o.pattern);
  if (o.count > 1) {
    poly(ctx, [18, -8, -14, -8, -22, -1, -14, 6, 18, 6]);
    inkFill(ctx, o.color2, 'plain');
  }
}
