import { noun } from './fake-measures.js';

export const RESIZED = {
  key: 'resized', name: 'Resized', tier: 2,
  applies: () => true,
  apply: (o, rng) => ({ ...o, s: o.s * (rng.chance(0.5) ? 1.3 : 0.74) }),
  phrase: (o, a) => `the ${noun(o)} ${a.s > o.s ? 'grew' : 'shrank'}`,
};
