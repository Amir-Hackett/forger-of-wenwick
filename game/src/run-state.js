// The rules of a run: start a set, judge each click as a find or a miss, run the clock, use the
// hints, and decide when a set is won, lost or summed up. No drawing here.
import { LADDER } from './sets-raise-the-difficulty.js';
import { buildSet } from './set-builder.js';
import { differenceAt, insideAnyFake } from './hit-test.js';
import { registerFind } from './combo-streak.js';
import { registerMiss } from './miss-penalty.js';
import { tickTimer } from './countdown-timer.js';
import { useLoupe } from './hint-narrows-never-reveals.js';
import { useWhisper } from './whisper-hint-names-a-kind.js';
import { starsFor } from './star-rating.js';
import { playChime } from './sound-chimes.js';

const SUMMARY_DELAY = 1.6;

export function createRun(seed) {
  const state = { seed, starsBySet: LADDER.map(() => 0), runScore: 0, phase: 'play' };
  startSet(state, 0);
  return state;
}

export function startSet(state, index) {
  const rung = LADDER[index];
  Object.assign(state, {
    setIndex: index,
    rung,
    set: buildSet(rung, state.seed),
    found: new Set(),
    foundAt: new Map(),
    foundOrder: [],
    misses: [],
    floaters: [],
    whispered: new Set(),
    loupe: { target: null, readyAt: 0, startedAt: -99, x: 0, y: 0 },
    whisper: { readyAt: 0, last: null, at: -99 },
    hintsUsed: 0,
    forged: 0,
    forgedFlash: -99,
    clock: 0,
    timeTotal: rung.seconds,
    timeLeft: rung.seconds,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lastFindAt: null,
    phase: 'play',
    result: null,
    endedAt: 0,
    panelsDirty: true,
    cursor: state.cursor ?? { side: 'left', x: 300, y: 260 },
  });
}

export function foundCount(state) {
  return state.found.size;
}

export function hungCount(state) {
  return state.set.hung;
}

/** A click on a panel at painting coordinates. Returns 'find', 'miss' or 'none'. */
export function clickScene(state, x, y) {
  if (state.phase !== 'play') return 'none';
  const index = differenceAt(state, x, y);
  if (index >= 0) {
    state.found.add(index);
    state.foundAt.set(index, state.clock);
    state.foundOrder.push(index);
    const { points, multiplier } = registerFind(state);
    const b = state.set.differences[index].box;
    state.floaters.push({ x: b.x + b.w / 2, y: b.y - 6, text: `+${points}`, sub: multiplier > 1 ? `x${multiplier} STREAK` : '', at: state.clock, kind: 'find' });
    playChime('find', multiplier);
    if (state.found.size === state.set.hung) endSet(state, 'won');
    return 'find';
  }
  if (insideAnyFake(state, x, y)) return 'none';
  const forged = registerMiss(state, x, y);
  state.floaters.push({ x, y: y - 14, text: '-5s', sub: forged >= 0 ? '+1 FAKE FORGED' : '', at: state.clock, kind: 'miss' });
  playChime('miss');
  if (state.timeLeft === 0) endSet(state, 'lost');
  return 'miss';
}

export function askLoupe(state) {
  if (state.phase === 'play' && useLoupe(state)) {
    playChime('hint');
    if (state.timeLeft === 0) endSet(state, 'lost');
  }
}

export function askWhisper(state) {
  if (state.phase === 'play' && useWhisper(state)) {
    playChime('hint');
    if (state.timeLeft === 0) endSet(state, 'lost');
  }
}

function endSet(state, result) {
  state.phase = result;
  state.result = result;
  state.endedAt = state.clock;
  if (result === 'won') {
    const bonus = Math.round(state.timeLeft) * 10;
    state.timeBonus = bonus;
    state.score += bonus;
    state.starsBySet[state.setIndex] = Math.max(state.starsBySet[state.setIndex], starsFor(state));
    state.runScore += state.score;
  } else {
    state.timeBonus = 0;
  }
  playChime(result === 'won' ? 'won' : 'lost');
}

export function togglePause(state) {
  if (state.phase === 'play') state.phase = 'paused';
  else if (state.phase === 'paused') state.phase = 'play';
}

/** Advance the run by dt seconds of play. */
export function tick(state, dt) {
  if (state.phase === 'paused' || state.phase === 'summary') return;
  state.clock += dt;
  if (state.phase === 'play') {
    if (tickTimer(state, dt)) endSet(state, 'lost');
  } else if ((state.phase === 'won' || state.phase === 'lost') && state.clock - state.endedAt >= SUMMARY_DELAY) {
    state.phase = 'summary';
  }
}

export function nextSet(state) {
  if (state.phase !== 'summary') return;
  if (state.result === 'won' && state.setIndex + 1 < LADDER.length) startSet(state, state.setIndex + 1);
  else if (state.result !== 'won') startSet(state, state.setIndex);
}

export function retrySet(state) {
  if (state.phase === 'summary' || state.phase === 'paused') startSet(state, state.setIndex);
}

export function isRunComplete(state) {
  return state.phase === 'summary' && state.result === 'won' && state.setIndex === LADDER.length - 1;
}
