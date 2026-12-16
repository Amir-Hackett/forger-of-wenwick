import { SWATCH } from '../wenwick-palette.js';
import { inkDot, inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

export function paintHouse(ctx, o) {
  poly(ctx, [-26, -34, -26, -48, -16, -48, -16, -28]);
  inkFill(ctx, SWATCH.brick);
  roundRect(ctx, -32, -10, 64, 50, 2);
  inkFill(ctx, o.color);
  poly(ctx, [-38, -8, 0, -40, 38, -8]);
  inkFill(ctx, o.color2, o.pattern);
  const gap = 52 / o.count;
  for (let i = 0; i < o.count; i += 1) {
    const x = -26 + gap * i + (gap - 11) / 2;
    if (o.lit) {
      ctx.fillStyle = 'rgba(255, 210, 110, 0.4)';
      ctx.fillRect(x - 3, -5, 17, 19);
    }
    roundRect(ctx, x, -2, 11, 13, 1);
    inkFill(ctx, o.lit ? '#ffd86b' : '#2f3d55', 'plain', false);
    ctx.beginPath();
    ctx.moveTo(x + 5.5, -2);
    ctx.lineTo(x + 5.5, 11);
    ctx.moveTo(x, 4.5);
    ctx.lineTo(x + 11, 4.5);
    inkLine(ctx, 0.45);
    if (i === 0) {
      roundRect(ctx, x - 1, 12, 13, 4, 1);
      inkFill(ctx, SWATCH.bark, 'plain', false);
      for (let f = 0; f < 3; f += 1) {
        ctx.fillStyle = f % 2 ? SWATCH.gold : SWATCH.rose;
        ctx.beginPath();
        ctx.arc(x + 2 + f * 3.5, 11, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  if (o.variant === 1) {
    ctx.beginPath();
    ctx.moveTo(-7, 40);
    ctx.lineTo(-7, 24);
    ctx.arc(0, 24, 7, Math.PI, 0);
    ctx.lineTo(7, 40);
    ctx.closePath();
  } else {
    roundRect(ctx, -7, 20, 14, 20, 1);
  }
  inkFill(ctx, SWATCH.bark, 'plain', false);
  inkDot(ctx, 4, 31, 1.2);
  roundRect(ctx, -10, 38, 20, 3, 1);
  inkFill(ctx, SWATCH.slate, 'plain', false);
}
