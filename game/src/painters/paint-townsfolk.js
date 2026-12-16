import { SKIN, SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

export function paintPerson(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-4, 12);
  ctx.lineTo(-5, 27);
  ctx.moveTo(4, 12);
  ctx.lineTo(5, 27);
  inkLine(ctx, 1.8);
  poly(ctx, [-9, -6, 9, -6, 12, 16, -12, 16]);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(-7, -3);
  ctx.lineTo(-12, 8);
  ctx.moveTo(7, -2);
  ctx.lineTo(13, 7);
  inkLine(ctx, 1.5);
  roundRect(ctx, 9, 5, 10, 8, 2);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  ellipse(ctx, 0, -14, 8, 8);
  inkFill(ctx, o.skin ?? SKIN[0], 'plain', false);
  inkDot(ctx, -2.5, -15, 1.2);
  inkDot(ctx, 3, -15, 1.2);
  ctx.beginPath();
  ctx.arc(0.5, -12.5, 3, 0.3, Math.PI - 0.3);
  inkLine(ctx, 0.5);
  if (o.variant === 1) {
    roundRect(ctx, -10, -22, 20, 3, 1);
    inkFill(ctx, o.color2, 'plain', false);
    roundRect(ctx, -6, -29, 12, 8, 2);
    inkFill(ctx, o.color2, 'plain', false);
  } else {
    ctx.beginPath();
    ctx.arc(0, -15, 8.5, Math.PI * 1.05, Math.PI * 1.95);
    ctx.closePath();
    inkFill(ctx, o.color2, 'plain', false);
  }
}
