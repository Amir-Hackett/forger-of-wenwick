// One way in for every check of a spot, whether it comes from the mouse, the keyboard or a
// replay: move the seeker there and let the rules judge it.
import { clickScene } from './run-state.js';

export function pressAt(state, side, x, y) {
  state.cursor.side = side;
  state.cursor.x = x;
  state.cursor.y = y;
  return clickScene(state, x, y);
}
