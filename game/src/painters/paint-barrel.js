import { ellipse, inkFill, inkLine } from '../ink-brush.js';

export function paintBarrel(ctx, o) {
  ellipse(ctx, 0, 0, 15, 18);
  inkFill(ctx, o.color, 'plain');
  for (let i = 0; i < o.count; i += 1) {
    const y = -12 + (24 / Math.max(1, o.count - 1)) * i;
    ctx.beginPath();
    ctx.moveTo(-14, y);
    ctx.lineTo(14, y);
    inkLine(ctx, 1.2);
  }
}
