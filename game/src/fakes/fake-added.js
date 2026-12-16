import { noun } from './fake-measures.js';

export const ADDED = {
  key: 'added', name: 'Added', tier: 1,
  applies: () => true,
  apply: (o) => ({ ...o }),
  addsToCopy: true,
  phrase: (o) => `an extra ${noun(o)} crept into the copy`,
};
