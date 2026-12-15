// Keyboard play, so the whole game runs without a mouse: arrows (Shift for big steps) move the
// seeker, Tab swaps panels, Space or Enter checks, H and W are the hints, P pauses, N goes on
// to the next set, R retries, M mutes.
import { askLoupe, askWhisper, nextSet, retrySet, togglePause } from './run-state.js';
import { moveCursor, swapCursorPanel } from './keyboard-cursor.js';
import { pressAt } from './press-at-panel.js';
import { setMuted, wakeAudio } from './sound-chimes.js';

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export function attachKeyboard(getState) {
  let muted = false;
  window.addEventListener('keydown', (event) => {
    wakeAudio();
    const state = getState();
    const arrow = ARROWS[event.code];
    if (arrow) moveCursor(state.cursor, arrow[0], arrow[1], event.shiftKey);
    else if (event.code === 'Tab') swapCursorPanel(state.cursor);
    else if (event.code === 'Space' || event.code === 'Enter') {
      if (state.phase === 'summary') nextSet(state);
      else pressAt(state, state.cursor.side, state.cursor.x, state.cursor.y);
    } else if (event.code === 'KeyH') askLoupe(state);
    else if (event.code === 'KeyW') askWhisper(state);
    else if (event.code === 'KeyP' || event.code === 'Escape') togglePause(state);
    else if (event.code === 'KeyN') nextSet(state);
    else if (event.code === 'KeyR') retrySet(state);
    else if (event.code === 'KeyM') setMuted((muted = !muted));
    else return;
    event.preventDefault();
  });
}
