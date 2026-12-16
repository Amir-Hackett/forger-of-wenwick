import { inkFill, poly, roundRect } from '../ink-brush.js';

export function paintLamp(ctx, o) {
  if (o.variant === 1) {
    const glow = ctx.createRadialGradient(0, -32, 2, 0, -32, 30);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-30, -62, 60, 60);
  }
  roundRect(ctx, -3, -22, 6, 70, 2);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [-10, -24, 10, -24, 7, -42, -7, -42]);
  inkFill(ctx, o.variant === 1 ? '#ffe27a' : '#5f6f86', 'plain', false);
  poly(ctx, [-11, -42, 0, -50, 11, -42]);
  inkFill(ctx, o.color, 'plain', false);
}
