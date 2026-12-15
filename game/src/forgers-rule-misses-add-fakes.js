// The Forger's Rule, the one rule both panels obey: every wrong click lets the Forger paint one
// more fake into his copy (up to his reserve), so a careless hunt grows longer, not just slower.
import { hangReserveFake } from './set-builder.js';

export const FORGER_RULE_TEXT = "FORGER'S RULE: every wrong click paints one more fake into the copy";

/** Apply the rule after a miss. Returns the new fake's index, or -1 when the Forger is out of paint. */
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
