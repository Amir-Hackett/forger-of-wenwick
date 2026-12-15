// Lantern mode: the Forger's copy hangs in a dark room and only a warm lantern pool, which
// follows the cursor across both panels, lights it. The original stays fully lit.

export const LANTERN_RADIUS = 105;

export function drawLanternMask(ctx, panel, lx, ly) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(panel.x, panel.y, panel.w, panel.h);
  ctx.clip();
  const g = ctx.createRadialGradient(lx, ly, LANTERN_RADIUS * 0.55, lx, ly, LANTERN_RADIUS);
  g.addColorStop(0, 'rgba(8, 6, 16, 0)');
  g.addColorStop(1, 'rgba(8, 6, 16, 0.93)');
  ctx.fillStyle = g;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  ctx.strokeStyle = 'rgba(255, 210, 120, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(lx, ly, LANTERN_RADIUS * 0.98, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
