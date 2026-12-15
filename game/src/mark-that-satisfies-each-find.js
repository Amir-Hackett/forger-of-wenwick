// The mark on each find, drawn on both panels: a thick gold ring that draws itself on in a
// quarter second with a pop, a burst of sparks and a ring wave, then settles with its number
// badge so a found fake reads at thumbnail size.
import { INK, UI, font } from './wenwick-palette.js';

const DRAW_ON = 0.28;
const BURST = 0.7;

export function ringRadius(box) {
  return Math.max(24, Math.min(66, Math.max(box.w, box.h) / 2 + 4));
}

export function drawFoundMark(ctx, cx, cy, box, number, age, color = UI.found) {
  const r = ringRadius(box);
  const t = Math.min(1, age / DRAW_ON);
  const pop = age < 0.45 ? 1 + 0.22 * Math.sin((age / 0.45) * Math.PI) : 1;
  const radius = r * pop;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * t);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 5.5;
  ctx.stroke();
  if (age < BURST) {
    const k = age / BURST;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = '#fff7d6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 10 + k * 34, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2 + 0.3;
      const d0 = radius + 6 + k * 26;
      const d1 = d0 + 10 - k * 6;
      ctx.strokeStyle = i % 2 ? color : '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * d0, cy + Math.sin(a) * d0);
      ctx.lineTo(cx + Math.cos(a) * d1, cy + Math.sin(a) * d1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  if (t >= 1) drawBadge(ctx, cx + radius * 0.72, cy - radius * 0.72, String(number), color);
  ctx.restore();
}

export function drawBadge(ctx, x, y, text, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = font(15, 900);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}
