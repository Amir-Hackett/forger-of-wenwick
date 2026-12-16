import { noun, typeOf } from './fake-measures.js';

export const MIRRORED = {
  key: 'mirrored', name: 'Mirrored', tier: 2,
  applies: (o, mode) => Boolean(typeOf(o).asym) && mode !== 'mirror',
  apply: (o) => ({ ...o, flip: -o.flip }),
  phrase: (o) => `the ${noun(o)} faces the other way`,
};
