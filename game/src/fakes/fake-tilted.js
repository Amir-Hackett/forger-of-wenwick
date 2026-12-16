import { noun, typeOf } from './fake-measures.js';

export const TILTED = {
  key: 'turned', name: 'Tilted', tier: 3,
  applies: (o) => typeOf(o).h <= 100,
  apply: (o, rng) => ({ ...o, rot: o.rot + (rng.chance(0.5) ? 0.42 : -0.42) }),
  phrase: (o) => `the ${noun(o)} is leaning`,
};
