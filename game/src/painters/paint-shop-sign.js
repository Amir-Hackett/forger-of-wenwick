import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

const EMBLEMS = [
  (ctx) => { ellipse(ctx, -6, 6, 5, 5); inkFill(ctx, SWATCH.gold, 'plain', false); roundRect(ctx, -2, 4, 14, 4, 1); inkFill(ctx, SWATCH.gold, 'plain', false); },
  (ctx) => { poly(ctx, [-12, 6, -4, 0, 8, 2, 12, 6, 8, 10, -4, 12]); inkFill(ctx, SWATCH.sky, 'plain', false); },
  (ctx) => { roundRect(ctx, -8, 0, 13, 13, 3); inkFill(ctx, SWATCH.snow, 'plain', false); ellipse(ctx, 7, 6, 3, 4); inkLine(ctx, 0.8); },
  (ctx) => { poly(ctx, [-6, -2, 1, -2, 1, 8, 10, 8, 10, 13, -6, 13]); inkFill(ctx, SWATCH.bark, 'plain', false); },
];

export function paintShopSign(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-20, -22);
  ctx.lineTo(20, -22);
  ctx.moveTo(-12, -22);
  ctx.lineTo(-12, -12);
  ctx.moveTo(12, -22);
  ctx.lineTo(12, -12);
  inkLine(ctx, 1);
  roundRect(ctx, -18, -12, 36, 34, 5);
  inkFill(ctx, o.color, 'plain');
  EMBLEMS[(o.clock.h + o.variant) % EMBLEMS.length](ctx);
}
