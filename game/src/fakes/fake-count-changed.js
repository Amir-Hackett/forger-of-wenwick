import { noun, typeOf } from './fake-measures.js';

export const COUNT_CHANGED = {
  key: 'count', name: 'Count changed', tier: 2,
  applies: (o) => Boolean(typeOf(o).count),
  apply: (o) => ({ ...o, count: o.count < typeOf(o).count[1] ? o.count + 1 : o.count - 1 }),
  phrase: (o, a) => `the ${noun(o)} has ${a.count} ${typeOf(o).count[2]}, not ${o.count}`,
};
