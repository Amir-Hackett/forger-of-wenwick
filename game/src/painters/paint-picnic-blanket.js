import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, poly } from '../ink-brush.js';

export function paintBlanket(ctx, o) {
  poly(ctx, [-36, -12, 40, -12, 46, 13, -46, 13]);
  inkFill(ctx, o.color, o.pattern);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -26 + i * 16, -2 + (i % 2) * 6, 5, 5);
    inkFill(ctx, i % 2 ? SWATCH.gold : SWATCH.brick, 'plain', false);
  }
}
