import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill } from '../ink-brush.js';

export function paintLilyPad(ctx, o) {
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 8, 0, 0.25, Math.PI * 2 - 0.05);
  ctx.lineTo(0, 2);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain');
  if (o.variant === 1) {
    ellipse(ctx, -4, -3, 6, 5);
    inkFill(ctx, SWATCH.rose, 'plain', false);
  }
}
