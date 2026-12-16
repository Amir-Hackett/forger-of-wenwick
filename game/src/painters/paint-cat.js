import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintCat(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-14, 18);
  ctx.quadraticCurveTo(-28, 10, -22, -8);
  inkLine(ctx, 2.4);
  ellipse(ctx, -2, 8, 14, 13);
  inkFill(ctx, o.color, o.pattern);
  ellipse(ctx, 6, -10, 10, 9);
  inkFill(ctx, o.color, 'plain');
  poly(ctx, [-1, -16, 0, -26, 6, -18]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [8, -18, 14, -26, 15, -14]);
  inkFill(ctx, o.color, 'plain', false);
  inkDot(ctx, 5, -11);
  inkDot(ctx, 11, -11);
  ctx.beginPath();
  ctx.moveTo(10, -6);
  ctx.lineTo(19, -7);
  ctx.moveTo(10, -5);
  ctx.lineTo(19, -3);
  inkLine(ctx, 0.35);
  if (o.variant === 1) {
    poly(ctx, [-4, -2, 14, -2, 12, 2, -2, 2]);
    inkFill(ctx, SWATCH.brick, 'plain', false);
  }
}
