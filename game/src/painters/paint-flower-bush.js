import { ellipse, inkFill } from '../ink-brush.js';

export function paintBush(ctx, o) {
  ellipse(ctx, 0, 4, 30, 12);
  inkFill(ctx, o.color2);
  for (let i = 0; i < o.count; i += 1) {
    const x = -22 + (44 / Math.max(1, o.count - 1)) * i;
    ellipse(ctx, x, -4 - (i % 2) * 4, 5, 5);
    inkFill(ctx, o.color, 'plain', false);
  }
}
