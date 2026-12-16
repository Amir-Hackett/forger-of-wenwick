import { ellipse, inkFill, inkLine, poly } from '../ink-brush.js';

export function paintBalloon(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(6, 16, -2, 30);
  inkLine(ctx, 0.8);
  ellipse(ctx, 0, -12, 17, 20);
  inkFill(ctx, o.color, o.pattern);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.ellipse(-6, -20, 3, 6, 0.4, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [-3, 7, 3, 7, 0, 11]);
  inkFill(ctx, o.color, 'plain', false);
}
