import { noun } from './fake-measures.js';

export const VANISHED = {
  key: 'vanished', name: 'Vanished', tier: 1,
  applies: () => true,
  apply: () => null,
  phrase: (o) => `the ${noun(o)} is gone from the copy`,
};
