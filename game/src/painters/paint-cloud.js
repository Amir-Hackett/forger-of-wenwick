import { inkFill } from '../ink-brush.js';

export function paintCloud(ctx, o) {
  ctx.beginPath();
  ctx.arc(-24, 6, 14, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(-6, -6, 18, Math.PI, Math.PI * 1.85);
  ctx.arc(20, -2, 15, Math.PI * 1.2, Math.PI * 0.2);
  ctx.lineTo(-24, 20);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain', false);
}
