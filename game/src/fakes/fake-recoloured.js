import { RECOLOUR_SET } from '../wenwick-palette.js';
import { FAIR_RECOLOUR, area, colourDistance, noun } from './fake-measures.js';

export const RECOLOURED = {
  key: 'recoloured', name: 'Recoloured', tier: 1,
  applies: (o) => o.type !== 'star' && area(o) >= 700,
  apply: (o, rng) => ({ ...o, color: rng.pick(RECOLOUR_SET.filter((c) => colourDistance(c, o.color) >= FAIR_RECOLOUR && c !== o.color2)) }),
  phrase: (o) => `the ${noun(o)} changed colour`,
};
