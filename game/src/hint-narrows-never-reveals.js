// The Loupe hint: for a cost in seconds it lays a lens on both panels that narrows from a wide
// ring to a smaller one around ONE unfound fake, never centred on it, then cools down before it
// can be used again. It shows where to look, never what changed.
import { spendTime } from './countdown-timer.js';
import { createRandom } from './seeded-random.js';
import { SCENE } from './board-layout.js';

export const LOUPE_COST = 10;
export const LOUPE_COOLDOWN = 20;
export const LOUPE_SHOW = 7;
const START_RADIUS = 170;
const END_RADIUS = 92;

export function loupeReady(state) {
  return state.clock >= state.loupe.readyAt && unfoundIndexes(state).length > 0;
}

export function unfoundIndexes(state) {
  const out = [];
  for (let i = 0; i < state.set.hung; i += 1) if (!state.found.has(i)) out.push(i);
  return out;
}

export function useLoupe(state) {
  if (!loupeReady(state)) return false;
  const rng = createRandom(state.set.seed + state.hintsUsed * 977 + 3);
  const target = rng.pick(unfoundIndexes(state));
  const box = state.set.differences[target].box;
  const angle = rng.range(0, Math.PI * 2);
  const off = rng.range(0.35, 0.55) * END_RADIUS;
  const keepIn = (v, size) => Math.max(END_RADIUS * 0.7, Math.min(size - END_RADIUS * 0.7, v));
  state.loupe = {
    target,
    x: keepIn(box.x + box.w / 2 + Math.cos(angle) * off, SCENE.width),
    y: keepIn(box.y + box.h / 2 + Math.sin(angle) * off, SCENE.height),
    startedAt: state.clock,
    readyAt: state.clock + LOUPE_COOLDOWN,
  };
  state.hintsUsed += 1;
  spendTime(state, LOUPE_COST);
  return true;
}

/** The lens now: null when none is showing, else its centre and radius. */
export function loupeNow(state) {
  const l = state.loupe;
  if (l.target === null || state.clock - l.startedAt > LOUPE_SHOW || state.found.has(l.target)) return null;
  const t = Math.min(1, (state.clock - l.startedAt) / 1.2);
  const ease = 1 - (1 - t) ** 3;
  return { x: l.x, y: l.y, r: START_RADIUS + (END_RADIUS - START_RADIUS) * ease, age: state.clock - l.startedAt };
}

export function loupeCooldownShare(state) {
  return Math.max(0, Math.min(1, (state.loupe.readyAt - state.clock) / LOUPE_COOLDOWN));
}
