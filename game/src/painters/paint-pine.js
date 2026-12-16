import { SWATCH } from '../wenwick-palette.js';
import { inkFill, poly, roundRect } from '../ink-brush.js';

export function paintPine(ctx, o) {
  roundRect(ctx, -4, 28, 8, 12, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  const h = 68 / o.count;
  for (let i = 0; i < o.count; i += 1) {
    const top = -40 + i * h * 0.85;
    const half = 10 + (i + 1) * (12 / o.count) * 1.2;
    poly(ctx, [0, top, half, top + h + 6, -half, top + h + 6]);
    inkFill(ctx, o.color, 'plain');
  }
  if (o.variant === 1) {
    poly(ctx, [0, -48, 5, -38, -5, -38]);
    inkFill(ctx, SWATCH.gold, 'plain', false);
  }
}
