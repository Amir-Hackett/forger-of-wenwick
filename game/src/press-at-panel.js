import { clickScene } from './run-state.js';

export function pressAt(state, side, x, y) {
  state.cursor.side = side;
  state.cursor.x = x;
  state.cursor.y = y;
  return clickScene(state, x, y);
}
