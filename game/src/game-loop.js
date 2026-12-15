// Boot and the one loop: read the URL (seed, starting set, a replay script, a still frame),
// start the run, then each frame advance the rules and paint the hunt or the appraisal.
import { createRun, startSet, tick } from './run-state.js';
import { createCanvasView } from './canvas-view.js';
import { drawHunt } from './board-renderer.js';
import { drawSetSummary } from './set-summary.js';
import { attachPointer } from './pointer-input.js';
import { attachKeyboard } from './keyboard-input.js';
import { runReplay } from './replay-script.js';
import { LADDER } from './sets-raise-the-difficulty.js';

const MAX_FRAME = 0.1;

export function boot(canvas, status) {
  const params = new URLSearchParams(window.location.search);
  const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
  const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 1e9);
  const state = createRun(seed);
  const startAt = Number.parseInt(params.get('set') ?? '1', 10);
  if (startAt > 1 && startAt <= LADDER.length) startSet(state, startAt - 1);
  const stars = params.get('stars');
  if (stars) [...stars].forEach((s, i) => { if (i < LADDER.length) state.starsBySet[i] = Number(s) || 0; });
  if (params.get('play')) runReplay(state, params.get('play'));
  const still = params.get('still') === '1';

  const ctx = canvas.getContext('2d');
  const canvasView = createCanvasView(canvas);
  const getState = () => state;
  attachPointer(canvas, canvasView, getState);
  attachKeyboard(getState);

  let last = performance.now();
  let lastAnnounced = '';
  function frame(now) {
    const dt = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    if (!still) tick(state, dt);
    const quality = canvasView.begin(ctx);
    if (state.phase === 'summary') drawSetSummary(ctx, state, quality);
    else drawHunt(ctx, state, quality);
    const line = `Set ${state.rung.number}: ${state.found.size} of ${state.set.hung} found, ${state.set.hung - state.found.size} left.`;
    if (line !== lastAnnounced) status.textContent = lastAnnounced = line;
    window.__frames = (window.__frames ?? 0) + 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__state = state;
}
