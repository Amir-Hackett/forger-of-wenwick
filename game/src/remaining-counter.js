// The counter that cannot be misread: "4 of 9 found · 5 LEFT", large, in the top band, with
// the found number in gold and what is left in orange.
import { INK, UI, font } from './wenwick-palette.js';

export function counterParts(state) {
  const found = state.found.size;
  const total = state.set.hung;
  return { found, total, left: total - found };
}

export function drawRemainingCounter(ctx, state, cx, y) {
  const { found, total, left } = counterParts(state);
  const parts = [
    [String(found), UI.found, 44],
    [` of ${total} found`, UI.text, 34],
    ['  ·  ', UI.muted, 34],
    [left === 0 ? 'ALL FOUND' : `${left} LEFT`, left === 0 ? UI.good : UI.left, 38],
  ];
  let width = 0;
  for (const [text, , size] of parts) {
    ctx.font = font(size, 900);
    width += ctx.measureText(text).width;
  }
  let x = cx - width / 2;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  for (const [text, color, size] of parts) {
    ctx.font = font(size, 900);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    x += ctx.measureText(text).width;
  }
}
