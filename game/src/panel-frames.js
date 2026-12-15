// The gilt frames both paintings hang in, with a name plate on each: the Original on the left,
// the Forger's Copy on the right (marked when it hangs mirrored or in the dark).
import { UI, font } from './wenwick-palette.js';

const PLATES = {
  left: 'THE ORIGINAL',
  right: { classic: "THE FORGER'S COPY", mirror: "FORGER'S COPY · HUNG MIRRORED", lantern: "FORGER'S COPY · LANTERN-LIT" },
};

export function drawFrame(ctx, panel, mode, tighten = 0, warm = 0) {
  const f = panel.frame + tighten * 6;
  const g = ctx.createLinearGradient(panel.x, panel.y - f, panel.x, panel.y + panel.h + f);
  g.addColorStop(0, '#f2cd72');
  g.addColorStop(0.5, UI.gilt);
  g.addColorStop(1, UI.giltDark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.rect(panel.x - f, panel.y - f, panel.w + f * 2, panel.h + f * 2);
  ctx.rect(panel.x, panel.y, panel.w, panel.h);
  ctx.fill('evenodd');
  if (warm > 0) {
    ctx.fillStyle = `rgba(255, 60, 40, ${0.55 * warm})`;
    ctx.fill('evenodd');
  }
  ctx.strokeStyle = '#3b2714';
  ctx.lineWidth = 2;
  ctx.strokeRect(panel.x - f, panel.y - f, panel.w + f * 2, panel.h + f * 2);
  ctx.strokeRect(panel.x, panel.y, panel.w, panel.h);
}

export function drawPlate(ctx, panel, mode) {
  const text = panel.side === 'left' ? PLATES.left : PLATES.right[mode];
  ctx.font = font(15, 800);
  const w = ctx.measureText(text).width + 24;
  const x = panel.x + panel.w / 2 - w / 2;
  const y = panel.y - panel.frame - 15;
  ctx.fillStyle = '#3b2714';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 22, 5);
  ctx.fill();
  ctx.strokeStyle = UI.gilt;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = panel.side === 'left' ? UI.text : UI.rule;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, panel.x + panel.w / 2, y + 12);
}
