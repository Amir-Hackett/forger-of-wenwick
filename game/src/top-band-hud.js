// The slim top band: the set's place in the ladder and the painting's name on the left, the
// counter and the Forger's Rule in the middle, score, streak and the gallery clock on the right.
import { UI, font } from './wenwick-palette.js';
import { LADDER } from './sets-raise-the-difficulty.js';
import { drawRemainingCounter } from './remaining-counter.js';
import { formatClock, timePressure } from './countdown-timer.js';
import { streakHeat } from './combo-streak.js';
import { FORGER_RULE_TEXT, forgerReserveLeft } from './forgers-rule-misses-add-fakes.js';

const MODE_NAMES = { classic: 'CLASSIC', mirror: 'MIRROR MODE', lantern: 'LANTERN MODE' };

function text(ctx, value, x, y, size, color, align = 'left', weight = 800) {
  ctx.font = font(size, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(value, x, y);
}

export function drawTopBand(ctx, state) {
  ctx.fillStyle = UI.band;
  ctx.fillRect(0, 0, 1280, 92);
  ctx.fillStyle = UI.bandEdge;
  ctx.fillRect(0, 90, 1280, 2);

  const rung = state.rung;
  text(ctx, 'THE FORGER OF WENWICK', 20, 24, 14, UI.gilt, 'left', 900);
  text(ctx, `SET ${rung.number} OF ${LADDER.length}`, 20, 52, 24, UI.text, 'left', 900);
  text(ctx, `${rung.grade.toUpperCase()} · ${MODE_NAMES[rung.mode]}`, 20, 78, 16, UI.rule, 'left', 900);
  ctx.font = font(24, 900);
  const setWidth = ctx.measureText(`SET ${rung.number} OF ${LADDER.length}`).width;
  text(ctx, rung.scene.name, 32 + setWidth, 52, 16, UI.muted, 'left', 700);

  drawRemainingCounter(ctx, state, 640, 50);
  const flash = state.clock - state.forgedFlash < 1.2;
  const rule = flash ? 'THE FORGER STRUCK: ONE MORE FAKE IS IN THE COPY' : `${FORGER_RULE_TEXT} (${forgerReserveLeft(state)} left)`;
  text(ctx, rule, 640, 80, 15, flash ? UI.miss : UI.rule, 'center', 900);

  text(ctx, `SCORE ${state.score}`, 1080, 40, 20, UI.text, 'right', 900);
  const heat = streakHeat(state);
  const streak = state.streak >= 2 ? `STREAK x${Math.min(state.streak, 5)}` : 'NO STREAK';
  text(ctx, streak, 1080, 68, 20, state.streak >= 2 ? UI.found : UI.muted, 'right', 900);
  if (heat > 0) {
    ctx.fillStyle = UI.found;
    ctx.fillRect(1080 - 120 * heat, 74, 120 * heat, 4);
  }

  const p = timePressure(state);
  const urgent = p > 0;
  const pulse = urgent ? 0.5 + 0.5 * Math.sin(state.clock * 10) : 0;
  text(ctx, urgent ? 'TIME PRESSURE · THE FRAME TIGHTENS' : 'GALLERY CLOSES IN', 1260, 20, 11, urgent ? UI.miss : UI.muted, 'right', 900);
  text(ctx, formatClock(state.timeLeft), 1260, 60, urgent ? 42 + pulse * 4 : 40, urgent ? UI.miss : UI.text, 'right', 900);
  const share = state.timeLeft / state.timeTotal;
  ctx.fillStyle = '#120c08';
  ctx.fillRect(1110, 70, 150, 10);
  ctx.fillStyle = urgent ? UI.miss : UI.good;
  ctx.fillRect(1110, 70, 150 * share, 10);
  ctx.strokeStyle = UI.bandEdge;
  ctx.strokeRect(1110, 70, 150, 10);
}
