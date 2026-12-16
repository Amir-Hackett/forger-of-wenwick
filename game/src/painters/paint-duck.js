import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, poly } from '../ink-brush.js';

export function paintDuck(ctx, o) {
  ellipse(ctx, -2, 6, 14, 8);
  inkFill(ctx, o.color, 'plain');
  ellipse(ctx, 9, -6, 6, 6);
  inkFill(ctx, o.color2, 'plain', false);
  poly(ctx, [14, -6, 20, -4, 14, -2]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  inkDot(ctx, 10, -7);
}
