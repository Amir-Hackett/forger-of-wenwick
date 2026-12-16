import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, roundRect, tint } from '../ink-brush.js';

const APPLES = [[-14, -16], [10, -20], [-4, -2], [16, -2], [-18, 2], [4, -28], [-8, -30]];

export function paintTree(ctx, o) {
  roundRect(ctx, -6, 6, 12, 34, 3);
  inkFill(ctx, SWATCH.bark, 'plain');
  if (o.variant === 1) ellipse(ctx, 0, -10, 24, 30);
  else ellipse(ctx, 0, -8, 30, 27);
  inkFill(ctx, o.color, o.pattern);
  ctx.fillStyle = tint(o.color, 0.25);
  for (const [x, y] of [[-12, -22], [8, -12], [-2, -26]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, 6, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, APPLES[i][0], APPLES[i][1], 4.5, 4.5);
    inkFill(ctx, o.color2, 'plain', false);
  }
}
