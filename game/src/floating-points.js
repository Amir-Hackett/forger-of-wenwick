// Points and penalties that float up from where they were earned ("+300 x3 STREAK", "-5s
// +1 FAKE FORGED") and fade over a second and a half.
import { INK, UI, font } from './wenwick-palette.js';

const LIFE = 1.6;

export function drawFloaters(ctx, floaters, clock, toPanelX, panelY) {
  for (const f of floaters) {
    const age = clock - f.at;
    if (age < 0 || age > LIFE) continue;
    const rise = 46 * (1 - (1 - age / LIFE) ** 2);
    const x = toPanelX(f.x);
    const y = panelY + f.y - rise;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (LIFE - age) / 0.4);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    ctx.font = font(30, 900);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeText(f.text, x, y);
    ctx.fillStyle = f.kind === 'find' ? UI.found : UI.miss;
    ctx.fillText(f.text, x, y);
    if (f.sub) {
      ctx.font = font(16, 900);
      ctx.lineWidth = 5;
      ctx.strokeText(f.sub, x, y + 20);
      ctx.fillStyle = f.kind === 'find' ? '#ffffff' : UI.rule;
      ctx.fillText(f.sub, x, y + 20);
    }
    ctx.restore();
  }
}
