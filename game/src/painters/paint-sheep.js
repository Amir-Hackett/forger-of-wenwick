import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkDot, inkFill, inkLine } from '../ink-brush.js';

export function paintSheep(ctx, o) {
  for (const x of [-12, -4, 8, 14]) {
    ctx.beginPath();
    ctx.moveTo(x, 6);
    ctx.lineTo(x, 18);
    inkLine(ctx, 1.6);
  }
  ctx.beginPath();
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2;
    ctx.arc(Math.cos(a) * 16, Math.sin(a) * 9, 7, a - 1.2, a + 1.2);
  }
  ctx.closePath();
  inkFill(ctx, o.color, 'plain');
  ellipse(ctx, 20, -6, 7, 6);
  inkFill(ctx, SWATCH.slate, 'plain', false);
  inkDot(ctx, 22, -7);
}
