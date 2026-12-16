import { inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintSled(ctx, o) {
  roundRect(ctx, -24, -8, 46, 9, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.lineTo(20, 8);
  ctx.quadraticCurveTo(30, 8, 28, -4);
  inkLine(ctx, 1.6);
  for (const x of [-16, 10]) {
    ctx.beginPath();
    ctx.moveTo(x, 1);
    ctx.lineTo(x, 8);
    inkLine(ctx, 1.2);
  }
}
