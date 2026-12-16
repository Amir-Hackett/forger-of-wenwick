import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, roundRect } from '../ink-brush.js';

const SPOTS = [[-9, -6], [6, -10], [0, -2], [11, -2], [-12, -1]];

export function paintMushroom(ctx, o) {
  roundRect(ctx, -6, 0, 12, 17, 4);
  inkFill(ctx, SWATCH.cream, 'plain');
  ctx.beginPath();
  ctx.arc(0, 2, 18, Math.PI, 0);
  ctx.closePath();
  inkFill(ctx, o.color);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, SPOTS[i][0], SPOTS[i][1], 3.8, 3.8);
    inkFill(ctx, SWATCH.snow, 'plain', false);
  }
}
