import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintBoat(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-6, 22);
  ctx.lineTo(-6, -42);
  inkLine(ctx, 1.4);
  poly(ctx, [-2, -40, -2, 18, 34, 18]);
  inkFill(ctx, o.color2, o.pattern);
  poly(ctx, [-6, -42, -6, -32, -20, -37]);
  inkFill(ctx, SWATCH.brick, 'plain', false);
  poly(ctx, [-44, 22, 44, 22, 32, 42, -32, 42]);
  inkFill(ctx, o.color);
  ctx.fillStyle = 'rgba(255, 246, 225, 0.5)';
  ctx.fillRect(-40, 25, 80, 3);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -20 + i * 13, 33, 3.5, 3.5);
    inkFill(ctx, SWATCH.cream, 'plain', false);
  }
}
