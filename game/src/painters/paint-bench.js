import { SWATCH } from '../wenwick-palette.js';
import { inkFill, inkLine, roundRect } from '../ink-brush.js';

export function paintBench(ctx, o) {
  for (const x of [-28, 26]) {
    ctx.beginPath();
    ctx.moveTo(x, 2);
    ctx.lineTo(x, 16);
    inkLine(ctx, 1.6);
  }
  roundRect(ctx, -34, -2, 68, 6, 2);
  inkFill(ctx, o.color, o.pattern);
  for (let i = 0; i < o.count; i += 1) {
    roundRect(ctx, -32, -16 + i * 6, 64, 4, 1);
    inkFill(ctx, o.color, 'plain', false);
  }
  roundRect(ctx, -33, -17, 4, 20, 1);
  inkFill(ctx, SWATCH.slate, 'plain', false);
  roundRect(ctx, 29, -17, 4, 20, 1);
  inkFill(ctx, SWATCH.slate, 'plain', false);
}
