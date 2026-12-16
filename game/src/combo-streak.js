
export const STREAK_WINDOW = 10;
export const MAX_MULTIPLIER = 5;
export const BASE_POINTS = 100;

export function registerFind(state) {
  const quick = state.lastFindAt !== null && state.clock - state.lastFindAt <= STREAK_WINDOW;
  state.streak = quick ? state.streak + 1 : 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.lastFindAt = state.clock;
  const multiplier = Math.min(state.streak, MAX_MULTIPLIER);
  const points = BASE_POINTS * multiplier;
  state.score += points;
  return { points, multiplier };
}

export function breakStreak(state) {
  state.streak = 0;
}

export function streakHeat(state) {
  if (state.streak < 2 || state.lastFindAt === null) return 0;
  return Math.max(0, 1 - (state.clock - state.lastFindAt) / STREAK_WINDOW);
}
