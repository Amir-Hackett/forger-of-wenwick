import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintLantern(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, -19);
  ctx.lineTo(0, -12);
  inkLine(ctx, 0.8);
  ellipse(ctx, 0, 2, 11, 14);
  inkFill(ctx, o.color, o.pattern);
  ctx.fillStyle = 'rgba(255, 228, 140, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  roundRect(ctx, -6, -14, 12, 4, 1);
  inkFill(ctx, SWATCH.gold, 'plain', false);
  roundRect(ctx, -6, 15, 12, 4, 1);
  inkFill(ctx, SWATCH.gold, 'plain', false);
}
