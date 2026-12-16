import { ellipse, inkFill, roundRect, tint } from '../ink-brush.js';

export function paintJar(ctx, o) {
  roundRect(ctx, -14, -12, 28, 34, 6);
  inkFill(ctx, tint(o.color, 0.35), 'plain');
  roundRect(ctx, -12, 0, 24, 20, 5);
  inkFill(ctx, o.color, o.pattern, false);
  roundRect(ctx, -11, -20, 22, 8, 2);
  inkFill(ctx, o.color2, 'plain', false);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -7 + i * 7, -5, 3.4, 3.4);
    inkFill(ctx, '#2f3d55', 'plain', false);
  }
}
