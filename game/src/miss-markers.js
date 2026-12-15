// The red cross a wrong click leaves on both panels: it slams in large, then stays small and
// dimmed for the rest of the set, so every miss is on the record.
import { INK, UI } from './wenwick-palette.js';

export function drawMissMark(ctx, x, y, age) {
  const fresh = Math.max(0, 1 - age / 0.5);
  const size = 11 + fresh * 10;
  ctx.save();
  ctx.globalAlpha = age > 2.5 ? 0.75 : 1;
  ctx.lineCap = 'round';
  for (const [color, width] of [[INK, 9], [UI.miss, 5]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x - size, y - size);
    ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y - size);
    ctx.lineTo(x - size, y + size);
    ctx.stroke();
  }
  if (fresh > 0) {
    ctx.strokeStyle = `rgba(255, 75, 62, ${fresh})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 18 + (1 - fresh) * 26, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
