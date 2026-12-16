import { hangReserveFake } from './set-builder.js';

export const FORGER_RULE_TEXT = "FORGER'S RULE: every wrong click paints one more fake into the copy";

export function forgerAnswersMiss(state) {
  const index = hangReserveFake(state.set);
  if (index >= 0) {
    state.forged += 1;
    state.forgedFlash = state.clock;
    state.panelsDirty = true;
  }
  return index;
}

export function forgerReserveLeft(state) {
  return state.set.differences.length - state.set.hung;
}
