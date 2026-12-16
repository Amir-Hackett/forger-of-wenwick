import { inkFill, inkLine } from '../ink-brush.js';

export function paintUmbrella(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(0, 20);
  ctx.arc(5, 20, 5, Math.PI, 0, true);
  inkLine(ctx, 1.4);
  ctx.beginPath();
  ctx.arc(0, -6, 24, Math.PI, 0);
  for (let i = 4; i > 0; i -= 1) ctx.arc(-24 + i * 12 - 6, -6, 6, 0, Math.PI, false);
  ctx.closePath();
  inkFill(ctx, o.color, o.pattern);
}
