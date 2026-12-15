// Mouse play: moving over either panel moves the seeker (and the lantern), clicking checks the
// spot under it on whichever panel was clicked.
import { panelAt } from './board-layout.js';
import { boardToScene } from './hit-test.js';
import { pressAt } from './press-at-panel.js';
import { wakeAudio } from './sound-chimes.js';

export function attachPointer(canvas, canvasView, getState) {
  function locate(event) {
    const b = canvasView.toBoard(event.clientX, event.clientY);
    const panel = panelAt(b.x, b.y);
    if (!panel) return null;
    const state = getState();
    return { side: panel.side, ...boardToScene(panel, b.x, b.y, state.rung.mode) };
  }
  canvas.addEventListener('pointermove', (event) => {
    const spot = locate(event);
    if (!spot) return;
    const cursor = getState().cursor;
    cursor.side = spot.side;
    cursor.x = spot.x;
    cursor.y = spot.y;
  });
  canvas.addEventListener('pointerdown', (event) => {
    wakeAudio();
    const spot = locate(event);
    if (spot) pressAt(getState(), spot.side, spot.x, spot.y);
  });
}
