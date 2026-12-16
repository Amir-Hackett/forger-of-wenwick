import { ellipse, inkDot, inkFill, poly } from '../ink-brush.js';

export function paintFish(ctx, o) {
  poly(ctx, [-18, -8, -10, 0, -18, 8]);
  inkFill(ctx, o.color, 'plain', false);
  ellipse(ctx, 2, 0, 13, 7);
  inkFill(ctx, o.color, o.pattern);
  inkDot(ctx, 9, -1);
}
