import { SWATCH } from '../wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly, roundRect } from '../ink-brush.js';

export function paintClockTower(ctx, o) {
  roundRect(ctx, -24, -40, 48, 115, 2);
  inkFill(ctx, o.color, 'plain');
  poly(ctx, [-30, -40, 0, -75, 30, -40]);
  inkFill(ctx, o.color2, o.pattern);
  ellipse(ctx, 0, -14, 17, 17);
  inkFill(ctx, SWATCH.snow, 'plain', false);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * 13, -14 - Math.cos(a) * 13);
    ctx.lineTo(Math.sin(a) * 15, -14 - Math.cos(a) * 15);
    inkLine(ctx, 0.5);
  }
  const hour = ((o.clock.h % 12) + o.clock.m / 60) * (Math.PI / 6);
  const minute = o.clock.m * (Math.PI / 30);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(Math.sin(hour) * 9, -14 - Math.cos(hour) * 9);
  inkLine(ctx, 1.4);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(Math.sin(minute) * 14, -14 - Math.cos(minute) * 14);
  inkLine(ctx, 1);
  for (let i = 0; i < o.count; i += 1) {
    roundRect(ctx, -6, 12 + i * 20, 12, 14, 6);
    inkFill(ctx, '#2f3d55', 'plain', false);
  }
}
