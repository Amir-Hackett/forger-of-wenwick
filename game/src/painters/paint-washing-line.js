import { SWATCH } from '../wenwick-palette.js';
import { inkFill, inkLine, poly } from '../ink-brush.js';

export function paintWashingLine(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-75, -18);
  ctx.quadraticCurveTo(0, -6, 75, -18);
  inkLine(ctx, 0.8);
  for (let i = 0; i < o.count; i += 1) {
    const x = -60 + (120 / Math.max(1, o.count - 1)) * i;
    const color = [o.color, o.color2, SWATCH.snow, SWATCH.gold][i % 4];
    if (i % 2) poly(ctx, [x - 10, -13, x + 10, -13, x + 8, 14, x - 8, 14]);
    else poly(ctx, [x - 12, -13, x + 12, -13, x + 9, -4, x + 8, 12, x - 8, 12, x - 9, -4]);
    inkFill(ctx, color, i === 0 ? o.pattern : 'plain');
  }
}
