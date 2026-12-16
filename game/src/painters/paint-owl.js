import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintOwl(ctx, o) {
  ellipse(ctx, 0, 4, 13, 16);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [-12, -8, -8, -20, -3, -10]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [12, -8, 8, -20, 3, -10]);
  inkFill(ctx, o.color, 'plain', false);
  for (const x of [-5, 5]) {
    ellipse(ctx, x, -4, 5, 5);
    inkFill(ctx, o.variant === 1 ? o.color : SWATCH.gold, 'plain', false);
    if (o.variant === 1) {
      ctx.beginPath();
      ctx.moveTo(x - 4, -4);
      ctx.lineTo(x + 4, -4);
      inkLine(ctx, 1.2);
    } else {
      inkDot(ctx, x, -4);
    }
  }
  poly(ctx, [-2, 1, 2, 1, 0, 5]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
}
