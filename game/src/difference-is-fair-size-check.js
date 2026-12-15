// Fairness rules every fake must pass before it is hung: big enough to see and click without
// zooming, wholly inside the painting, and never touching another fake's area.
import { SCENE } from './board-layout.js';
import { objectBox } from './object-types.js';

export const MIN_SIDE = 20;
export const MIN_AREA = 650;
const CLICK_PAD = 9;
const MIN_CLICK_SIDE = 38;

/** The clickable area of a difference: both versions of the object, padded to a fair target. */
export function hitBoxOf(before, after) {
  const a = objectBox(before);
  const b = after ? objectBox(after) : a;
  let x0 = Math.min(a.x, b.x) - CLICK_PAD;
  let y0 = Math.min(a.y, b.y) - CLICK_PAD;
  let x1 = Math.max(a.x + a.w, b.x + b.w) + CLICK_PAD;
  let y1 = Math.max(a.y + a.h, b.y + b.h) + CLICK_PAD;
  if (x1 - x0 < MIN_CLICK_SIDE) {
    const c = (x0 + x1) / 2;
    x0 = c - MIN_CLICK_SIDE / 2;
    x1 = c + MIN_CLICK_SIDE / 2;
  }
  if (y1 - y0 < MIN_CLICK_SIDE) {
    const c = (y0 + y1) / 2;
    y0 = c - MIN_CLICK_SIDE / 2;
    y1 = c + MIN_CLICK_SIDE / 2;
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** True when the object is large enough on screen and both versions stay inside the scene. */
export function isFairSize(before, after) {
  for (const o of after ? [before, after] : [before]) {
    const box = objectBox(o);
    if (Math.min(box.w, box.h) < MIN_SIDE || box.w * box.h < MIN_AREA) return false;
    if (box.x < 4 || box.y < 4 || box.x + box.w > SCENE.width - 4 || box.y + box.h > SCENE.height - 4) return false;
  }
  return true;
}

/**
 * True when objects painted over this one (later in the list) would hide much of it: a grid of
 * sample points over its box, and the share that falls under a later object's box.
 */
export function isMostlyHidden(objects, index, limit = 0.4) {
  const box = objectBox(objects[index]);
  const later = objects.slice(index + 1).filter((o) => o.type !== 'star').map(objectBox);
  let covered = 0;
  const n = 6;
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      const x = box.x + ((i + 0.5) / n) * box.w;
      const y = box.y + ((j + 0.5) / n) * box.h;
      if (later.some((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)) covered += 1;
    }
  }
  return covered / (n * n) > limit;
}

export function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/** True when a new hit box keeps clear of every fake already placed. */
export function keepsClear(box, placed) {
  return placed.every((d) => !boxesOverlap(box, d.box));
}
