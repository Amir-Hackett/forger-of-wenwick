import { SWATCH } from '../wenwick-palette.js';
import { inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

const TOWER = [-20, 75, -13, -40, 13, -40, 20, 75];

export function paintLighthouse(ctx, o) {
  poly(ctx, TOWER);
  inkFill(ctx, SWATCH.snow, 'plain');
  ctx.save();
  poly(ctx, TOWER);
  ctx.clip();
  const step = 115 / (o.count * 2);
  ctx.fillStyle = o.color;
  for (let i = 0; i < o.count; i += 1) ctx.fillRect(-30, -40 + step * (i * 2 + 1), 60, step);
  ctx.restore();
  poly(ctx, TOWER);
  inkLine(ctx);
  roundRect(ctx, -12, -60, 24, 20, 2);
  inkFill(ctx, o.variant === 1 ? '#ffe27a' : '#5f6f86', 'plain', false);
  poly(ctx, [-16, -60, 0, -75, 16, -60]);
  inkFill(ctx, o.color2);
}
