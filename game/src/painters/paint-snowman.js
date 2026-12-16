import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, poly, roundRect } from '../ink-brush.js';

export function paintSnowman(ctx, o) {
  ellipse(ctx, 0, 18, 19, 17);
  inkFill(ctx, SWATCH.snow, 'plain');
  ellipse(ctx, 0, -10, 14, 13);
  inkFill(ctx, SWATCH.snow, 'plain');
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, 0, 7 + i * 8, 3.6, 3.6);
    inkFill(ctx, '#2f3d55', 'plain', false);
  }
  inkDot(ctx, -4, -13, 1.6);
  inkDot(ctx, 4, -13, 1.6);
  poly(ctx, [-12, -2, 12, -2, 12, 3, -12, 3]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [0, -10, 10, -8, 0, -6]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  if (o.variant === 1) {
    roundRect(ctx, -10, -32, 20, 12, 1);
    inkFill(ctx, '#2f3d55', 'plain', false);
    roundRect(ctx, -14, -22, 28, 4, 1);
    inkFill(ctx, '#2f3d55', 'plain', false);
  } else {
    ctx.beginPath();
    ctx.arc(0, -20, 11, Math.PI, 0);
    ctx.closePath();
    inkFill(ctx, o.color2, 'stripes', false);
  }
}
