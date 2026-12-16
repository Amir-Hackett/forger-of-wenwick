import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintDog(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-14, -2);
  ctx.quadraticCurveTo(-22, -10, -20, -14);
  inkLine(ctx, 1.8);
  for (const x of [-10, -4, 6, 11]) {
    ctx.beginPath();
    ctx.moveTo(x, 4);
    ctx.lineTo(x, 14);
    inkLine(ctx, 1.7);
  }
  ellipse(ctx, -2, 2, 15, 8);
  inkFill(ctx, o.color, o.pattern);
  ellipse(ctx, 13, -7, 8, 7);
  inkFill(ctx, o.color, 'plain');
  poly(ctx, [9, -12, 6, -2, 11, -6]);
  inkFill(ctx, o.color2, 'plain', false);
  inkDot(ctx, 15, -9, 1.5);
  inkDot(ctx, 21, -6, 2);
  if (o.variant === 1) {
    poly(ctx, [4, -6, 11, -2, 9, 3, 2, -1]);
    inkFill(ctx, SWATCH.brick, 'plain', false);
    ellipse(ctx, 7, 4, 3.5, 3.5);
    inkFill(ctx, SWATCH.gold, 'plain', false);
  }
}
