import { typeOf } from './fake-measures.js';

const clockText = (c) => `${c.h}:${String(c.m).padStart(2, '0')}`;

export const CLOCK_TIME = {
  key: 'clock', name: 'Clock time', tier: 3,
  applies: (o) => Boolean(typeOf(o).clock),
  apply: (o, rng) => ({ ...o, clock: { h: ((o.clock.h + rng.int(3, 5) - 1) % 12) + 1, m: (o.clock.m + 30) % 60 } }),
  phrase: (o, a) => `the clock reads ${clockText(a.clock)}, not ${clockText(o.clock)}`,
};
