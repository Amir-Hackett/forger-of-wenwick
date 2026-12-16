import { INK } from '../wenwick-palette.js';
import { ellipse, inkFill } from '../ink-brush.js';

export function paintButterfly(ctx, o) {
  for (const s of [-1, 1]) {
    ellipse(ctx, s * 9, -5, 9, 8);
    inkFill(ctx, o.color, o.pattern, false);
    ellipse(ctx, s * 7, 7, 6, 5);
    inkFill(ctx, o.color2, 'plain', false);
  }
  ellipse(ctx, 0, 0, 2.5, 10);
  inkFill(ctx, INK, 'plain', false);
}
