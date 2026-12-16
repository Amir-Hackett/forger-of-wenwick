import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintCart(ctx, o) {
  roundRect(ctx, -34, -14, 60, 22, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(26, 2);
  ctx.lineTo(40, 8);
  inkLine(ctx, 1.4);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -24 + i * 11, -18, 6, 6);
    inkFill(ctx, i % 2 ? SWATCH.gold : o.color2, 'plain', false);
  }
  for (const x of [-20, 14]) {
    ellipse(ctx, x, 14, 10, 10);
    inkFill(ctx, SWATCH.bark, 'plain', false);
    ctx.beginPath();
    ctx.moveTo(x - 9, 14);
    ctx.lineTo(x + 9, 14);
    ctx.moveTo(x, 5);
    ctx.lineTo(x, 23);
    inkLine(ctx, 0.5);
    ellipse(ctx, x, 14, 3, 3);
    inkFill(ctx, SWATCH.cream, 'plain', false);
  }
}
