// Maps a board point to painting coordinates (undoing the mirror on a mirrored copy) and finds
// the unfound, hung fake under it.
import { SCENE } from './board-layout.js';

export function boardToScene(panel, bx, by, mode) {
  let x = bx - panel.x;
  const y = by - panel.y;
  if (panel.side === 'right' && mode === 'mirror') x = SCENE.width - x;
  return { x, y };
}

export function sceneToPanelX(panel, x, mode) {
  return panel.side === 'right' && mode === 'mirror' ? panel.x + SCENE.width - x : panel.x + x;
}

export function differenceAt(state, x, y) {
  const { differences, hung } = state.set;
  let best = -1;
  let bestArea = Infinity;
  for (let i = 0; i < hung; i += 1) {
    if (state.found.has(i)) continue;
    const b = differences[i].box;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && b.w * b.h < bestArea) {
      best = i;
      bestArea = b.w * b.h;
    }
  }
  return best;
}

/** True when a point is inside any fake's box, found or not (a click there is never a miss). */
export function insideAnyFake(state, x, y) {
  const { differences, hung } = state.set;
  for (let i = 0; i < hung; i += 1) {
    const b = differences[i].box;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return true;
  }
  return false;
}
