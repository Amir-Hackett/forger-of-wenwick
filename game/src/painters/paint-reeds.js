import { inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintReeds(ctx, o) {
  for (let i = 0; i < o.count; i += 1) {
    const x = -14 + i * 7;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.quadraticCurveTo(x + 4, 0, x + 2, -16 + (i % 2) * 5);
    inkLine(ctx, 0.9);
    roundRect(ctx, x, -18 + (i % 2) * 5, 5, 11, 2);
    inkFill(ctx, o.color, 'plain', false);
  }
}
