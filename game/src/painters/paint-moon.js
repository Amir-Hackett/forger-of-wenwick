import { inkFill } from '../ink-brush.js';

export function paintMoon(ctx, o) {
  const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, 25);
  halo.addColorStop(0, 'rgba(255, 241, 184, 0.35)');
  halo.addColorStop(1, 'rgba(255, 241, 184, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-25, -25, 50, 50);
  ctx.beginPath();
  ctx.arc(0, 0, 20, Math.PI * 0.3, Math.PI * 1.7);
  ctx.arc(9, 0, 15, Math.PI * 1.55, Math.PI * 0.45, true);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain', false);
}
