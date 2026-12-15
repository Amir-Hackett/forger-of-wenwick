// Stars for a finished set: one for finishing, one for keeping a third of the clock, one for a
// clean hunt (at most one miss and no hints).

export function starsFor(state) {
  if (state.result !== 'won') return 0;
  let stars = 1;
  if (state.timeLeft >= state.timeTotal / 3) stars += 1;
  if (state.misses.length <= 1 && state.hintsUsed === 0) stars += 1;
  return stars;
}

export function accuracyOf(state) {
  const clicks = state.found.size + state.misses.length;
  return clicks === 0 ? 100 : Math.round((state.found.size / clicks) * 100);
}
