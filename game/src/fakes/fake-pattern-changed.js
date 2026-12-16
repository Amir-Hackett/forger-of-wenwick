import { PATTERNS, area, noun, typeOf } from './fake-measures.js';

export const PATTERN_CHANGED = {
  key: 'pattern', name: 'Pattern changed', tier: 3,
  applies: (o) => Boolean(typeOf(o).pattern) && area(o) >= 1500,
  apply: (o, rng) => ({ ...o, pattern: rng.pick(PATTERNS.filter((p) => p !== o.pattern)) }),
  phrase: (o, a) => `the ${noun(o)} went from ${o.pattern} to ${a.pattern}`,
};
