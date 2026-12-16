import { ellipse, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintFlowerPot(ctx, o) {
  for (let i = 0; i < o.count; i += 1) {
    const x = -14 + (28 / Math.max(1, o.count - 1)) * i;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(x * 0.5, -8, x, -18 + (i % 2) * 6);
    inkLine(ctx, 0.8);
    ellipse(ctx, x, -18 + (i % 2) * 6, 6, 6);
    inkFill(ctx, o.color2, 'plain', false);
  }
  poly(ctx, [-16, 4, 16, 4, 12, 28, -12, 28]);
  inkFill(ctx, o.color, o.pattern);
}
