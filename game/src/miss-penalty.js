// Wrong clicks: each leaves a red cross where it landed (on both panels), costs seconds,
// breaks the streak and, by the Forger's Rule, may add a fake.
import { spendTime } from './countdown-timer.js';
import { breakStreak } from './combo-streak.js';
import { forgerAnswersMiss } from './forgers-rule-misses-add-fakes.js';

export const MISS_SECONDS = 5;

export function registerMiss(state, x, y) {
  spendTime(state, MISS_SECONDS);
  breakStreak(state);
  const forged = forgerAnswersMiss(state);
  state.misses.push({ x, y, at: state.clock, forged: forged >= 0 });
  return forged;
}
