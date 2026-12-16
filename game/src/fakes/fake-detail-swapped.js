import { noun, typeOf } from './fake-measures.js';

export const DETAIL_SWAPPED = {
  key: 'detail', name: 'Detail swapped', tier: 3,
  applies: (o) => Boolean(typeOf(o).variant),
  apply: (o) => ({ ...o, variant: 1 - o.variant }),
  phrase: (o) => `the ${noun(o)}'s ${typeOf(o).variant} is different`,
};
