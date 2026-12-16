import { inkFill, inkLine, poly } from '../ink-brush.js';

export function paintBunting(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-85, -14);
  ctx.quadraticCurveTo(0, 2, 85, -14);
  inkLine(ctx, 0.8);
  for (let i = 0; i < o.count; i += 1) {
    const t = (i + 0.5) / o.count;
    const x = -85 + 170 * t;
    const y = -14 + 32 * t * (1 - t);
    poly(ctx, [x - 7, y, x + 7, y, x, y + 16]);
    inkFill(ctx, i % 2 ? o.color2 : o.color, 'plain', false);
  }
}
