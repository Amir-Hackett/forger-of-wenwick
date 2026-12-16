import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintBeehive(ctx, o) {
  roundRect(ctx, -18, 14, 36, 8, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  ctx.beginPath();
  ctx.moveTo(-17, 14);
  ctx.bezierCurveTo(-20, -26, 20, -26, 17, 14);
  ctx.closePath();
  inkFill(ctx, o.color);
  for (let i = 1; i <= o.count; i += 1) {
    const y = 14 - i * (30 / (o.count + 1));
    ctx.beginPath();
    ctx.moveTo(-17, y);
    ctx.lineTo(17, y);
    inkLine(ctx, 0.9);
  }
  ellipse(ctx, 0, 8, 4, 4);
  inkFill(ctx, '#2f3d55', 'plain', false);
}
