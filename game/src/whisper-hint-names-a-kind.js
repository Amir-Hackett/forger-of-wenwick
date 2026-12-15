// The Whisper hint: for a few seconds' cost the ledger unseals the KIND of one unfound fake
// ("something was Tilted"), never its place, then cools down.
import { spendTime } from './countdown-timer.js';
import { unfoundIndexes } from './hint-narrows-never-reveals.js';

export const WHISPER_COST = 5;
export const WHISPER_COOLDOWN = 15;

export function whisperReady(state) {
  return state.clock >= state.whisper.readyAt && unfoundIndexes(state).some((i) => !state.whispered.has(i));
}

export function useWhisper(state) {
  if (!whisperReady(state)) return false;
  const target = unfoundIndexes(state).find((i) => !state.whispered.has(i));
  state.whispered.add(target);
  state.whisper = { readyAt: state.clock + WHISPER_COOLDOWN, last: target, at: state.clock };
  state.hintsUsed += 1;
  spendTime(state, WHISPER_COST);
  return true;
}

export function whisperCooldownShare(state) {
  return Math.max(0, Math.min(1, (state.whisper.readyAt - state.clock) / WHISPER_COOLDOWN));
}
