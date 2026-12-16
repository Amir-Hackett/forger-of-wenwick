import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintFountain(ctx, o) {
  ctx.strokeStyle = 'rgba(160, 215, 240, 0.95)';
  for (let i = 0; i < o.count; i += 1) {
    const side = i % 2 ? 1 : -1;
    const reach = 18 + Math.floor(i / 2) * 12;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(side * reach * 0.6, -40, side * reach, 6);
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  roundRect(ctx, -6, -18, 12, 30, 2);
  inkFill(ctx, o.color);
  ellipse(ctx, 0, -22, 14, 5);
  inkFill(ctx, o.color, 'plain', false);
  ellipse(ctx, 0, 18, 44, 14);
  inkFill(ctx, o.color, o.pattern);
  ellipse(ctx, 0, 15, 36, 8);
  inkFill(ctx, SWATCH.sky, 'plain', false);
  ctx.beginPath();
  ctx.moveTo(-20, 15);
  ctx.lineTo(-10, 15);
  inkLine(ctx, 0.4);
}
