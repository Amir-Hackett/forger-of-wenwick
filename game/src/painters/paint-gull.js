import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, poly } from '../ink-brush.js';

export function paintGull(ctx, o) {
  ellipse(ctx, 0, 2, 12, 6);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [-4, 0, -16, -9, 4, -2]);
  inkFill(ctx, o.color2, 'plain', false);
  ellipse(ctx, 11, -2, 5, 5);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [15, -2, 21, 0, 15, 1]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  inkDot(ctx, 12, -3);
}
