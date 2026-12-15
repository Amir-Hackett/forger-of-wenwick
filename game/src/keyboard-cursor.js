// Keyboard play: the arrow keys move a seeker across the painting (Shift for big steps), Tab
// moves it to the other panel, Space or Enter checks the spot under it. It is drawn on both
// panels so the eye can compare the same place.
import { SCENE } from './board-layout.js';
import { INK, UI } from './wenwick-palette.js';

const STEP = 12;

export function moveCursor(cursor, dx, dy, big) {
  const step = big ? STEP * 3 : STEP;
  cursor.x = Math.max(0, Math.min(SCENE.width, cursor.x + dx * step));
  cursor.y = Math.max(0, Math.min(SCENE.height, cursor.y + dy * step));
}

export function swapCursorPanel(cursor) {
  cursor.side = cursor.side === 'left' ? 'right' : 'left';
}

export function drawCursor(ctx, x, y, active) {
  ctx.save();
  ctx.lineWidth = active ? 3 : 2;
  ctx.setLineDash(active ? [] : [5, 5]);
  for (const [color, width] of [[INK, 5], [active ? UI.text : UI.hint, 2.5]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.moveTo(x - 24, y);
    ctx.lineTo(x - 8, y);
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x + 24, y);
    ctx.moveTo(x, y - 24);
    ctx.lineTo(x, y - 8);
    ctx.moveTo(x, y + 8);
    ctx.lineTo(x, y + 24);
    ctx.stroke();
  }
  ctx.restore();
}
