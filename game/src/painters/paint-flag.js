import { SWATCH } from '../wenwick-palette.js';
import { inkFill, poly, roundRect } from '../ink-brush.js';

export function paintFlag(ctx, o) {
  roundRect(ctx, -16, -40, 3, 82, 1);
  inkFill(ctx, SWATCH.slate, 'plain', false);
  poly(ctx, [-13, -38, 20, -30, -13, -18]);
  inkFill(ctx, o.color, o.pattern);
}
