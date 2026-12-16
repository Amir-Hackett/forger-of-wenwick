import { noun } from './fake-measures.js';

export const MOVED = {
  key: 'moved', name: 'Moved', tier: 2,
  applies: () => true,
  apply: (o, rng, subtle) => {
    const d = (subtle ? rng.range(20, 26) : rng.range(30, 40)) * (rng.chance(0.5) ? 1 : -1);
    return rng.chance(0.6) ? { ...o, x: o.x + d } : { ...o, y: o.y + d * 0.7 };
  },
  phrase: (o) => `the ${noun(o)} was moved`,
};
