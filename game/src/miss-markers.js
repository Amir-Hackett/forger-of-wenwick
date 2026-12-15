// The red cross a wrong click leaves on both panels: it slams in large, then stays small and
// dimmed for the rest of the set, so every miss is on the record.
import { INK, UI } from './wenwick-palette.js';

export function drawMissMark(ctx, x, y, age, forged = false) {
  if (forged) drawForgedTag(ctx, x, y + 26);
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

/** The lasting tag under a miss that made the Forger paint a new fake: the rule at work. */
function drawForgedTag(ctx, x, y) {
  ctx.save();
  ctx.font = '900 13px "Avenir Next", "Segoe UI", Arial, sans-serif';
  const text = '−5s · +1 FAKE';
  const w = ctx.measureText(text).width + 12;
  ctx.fillStyle = UI.miss;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 9, w, 19, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff4dc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}
