import { area, noun } from './fake-measures.js';

export const SHADOW_MISMATCH = {
  key: 'shadow', name: 'Shadow mismatch', tier: 3,
  applies: (o) => o.shadow !== 0 && area(o) >= 1100 && !o.rot && o.type !== 'lighthouse',
  apply: (o) => ({ ...o, shadow: -o.shadow }),
  phrase: (o) => `the ${noun(o)}'s shadow falls toward the light`,
};
