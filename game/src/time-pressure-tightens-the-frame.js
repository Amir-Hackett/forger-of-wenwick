// Time pressure you can feel in the frame: in the last third of the clock the gilt frames
// thicken and glow red, a red vignette closes in on the board and pulses faster as the
// seconds run out.
import { BOARD } from './board-layout.js';
import { timePressure } from './countdown-timer.js';

export function pressureNow(state) {
  return state.phase === 'play' || state.phase === 'paused' ? timePressure(state) : 0;
}

/** How far the frames tighten (0..1) and how warm they glow (0..1) at this moment. */
export function frameTension(state) {
  const p = pressureNow(state);
  const pulse = p > 0 ? 0.5 + 0.5 * Math.sin(state.clock * (4 + p * 8)) : 0;
  return { tighten: p, warm: p * (0.55 + 0.45 * pulse) };
}

export function drawPressureVignette(ctx, state) {
  const { warm } = frameTension(state);
  if (warm <= 0) return;
  const g = ctx.createRadialGradient(BOARD.width / 2, BOARD.height / 2, BOARD.height * 0.45, BOARD.width / 2, BOARD.height / 2, BOARD.width * 0.62);
  g.addColorStop(0, 'rgba(255, 40, 20, 0)');
  g.addColorStop(1, `rgba(255, 40, 20, ${0.5 * warm})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BOARD.width, BOARD.height);
}
