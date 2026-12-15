// Draws the Loupe hint's lens on a panel: the painting dims outside the lens, the lens rim is a
// bright dashed ring, and a tag shows what it cost.
import { UI, font } from './wenwick-palette.js';
import { LOUPE_COST } from './hint-narrows-never-reveals.js';

export function drawLoupeLens(ctx, panel, cx, cy, r, age) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(panel.x, panel.y, panel.w, panel.h);
  ctx.arc(cx, cy, r, 0, Math.PI * 2, true);
  ctx.fillStyle = 'rgba(12, 18, 36, 0.55)';
  ctx.fill();
  ctx.setLineDash([14, 8]);
  ctx.lineDashOffset = -age * 30;
  ctx.strokeStyle = UI.hint;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  const label = `LOUPE  −${LOUPE_COST}s`;
  ctx.font = font(16, 900);
  const w = ctx.measureText(label).width + 18;
  const ty = Math.max(panel.y + 6, cy - r - 30);
  const tx = Math.min(Math.max(cx - w / 2, panel.x + 6), panel.x + panel.w - w - 6);
  ctx.fillStyle = UI.hint;
  ctx.beginPath();
  ctx.roundRect(tx, ty, w, 24, 6);
  ctx.fill();
  ctx.fillStyle = '#0c1224';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, tx + 9, ty + 13);
  ctx.restore();
}
