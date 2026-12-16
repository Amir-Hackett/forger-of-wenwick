
export function tickTimer(state, dt) {
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  return state.timeLeft === 0;
}

export function spendTime(state, seconds) {
  state.timeLeft = Math.max(0, state.timeLeft - seconds);
}

export function formatClock(seconds) {
  const s = Math.ceil(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function timePressure(state) {
  const share = state.timeLeft / state.timeTotal;
  return Math.max(0, Math.min(1, (0.34 - share) / 0.34));
}
