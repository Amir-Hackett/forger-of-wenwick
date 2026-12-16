import { inkFill, inkLine, poly } from '../ink-brush.js';

export function paintKite(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(14, 16, -12, 26, 6, 38);
  inkLine(ctx, 0.8);
  for (let i = 0; i < 3; i += 1) {
    poly(ctx, [2 + i * 1.5, 14 + i * 8, 8 + i * 1.5, 12 + i * 8, 6 + i * 1.5, 18 + i * 8]);
    inkFill(ctx, o.color2, 'plain', false);
  }
  poly(ctx, [0, -38, 18, -16, 0, 4, -14, -16]);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(0, -38);
  ctx.lineTo(0, 4);
  ctx.moveTo(-14, -16);
  ctx.lineTo(18, -16);
  inkLine(ctx, 0.5);
}
