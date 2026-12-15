// The twelve kinds of fake the Forger paints. Each is built from a scene's own object, has a
// subtlety tier (1 plain, 2 sharper eyes, 3 hidden by design), a name the game shows, and a
// sentence for the ledger once it is found.
import { OBJECT_TYPES } from './object-types.js';
import { RECOLOUR_SET } from './wenwick-palette.js';

const PATTERNS = ['plain', 'stripes', 'dots', 'checks', 'bands'];
const noun = (o) => OBJECT_TYPES[o.type].noun;
const area = (o) => OBJECT_TYPES[o.type].w * OBJECT_TYPES[o.type].h * o.s * o.s;

function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Colour distance: a recolour must move at least this far to be fair at a glance. */
export function colourDistance(a, b) {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}
const FAIR_RECOLOUR = 130;
const clockText = (c) => `${c.h}:${String(c.m).padStart(2, '0')}`;

export const DIFFERENCE_KINDS = [
  {
    key: 'vanished', name: 'Vanished', tier: 1,
    applies: () => true,
    apply: () => null,
    phrase: (o) => `the ${noun(o)} is gone from the copy`,
  },
  {
    key: 'added', name: 'Added', tier: 1,
    applies: () => true,
    apply: (o) => ({ ...o }),
    addsToCopy: true,
    phrase: (o) => `an extra ${noun(o)} crept into the copy`,
  },
  {
    key: 'recoloured', name: 'Recoloured', tier: 1,
    applies: (o) => o.type !== 'star' && area(o) >= 700,
    apply: (o, rng) => ({ ...o, color: rng.pick(RECOLOUR_SET.filter((c) => colourDistance(c, o.color) >= FAIR_RECOLOUR && c !== o.color2)) }),
    phrase: (o) => `the ${noun(o)} changed colour`,
  },
  {
    key: 'resized', name: 'Resized', tier: 2,
    applies: () => true,
    apply: (o, rng) => ({ ...o, s: o.s * (rng.chance(0.5) ? 1.3 : 0.74) }),
    phrase: (o, a) => `the ${noun(o)} ${a.s > o.s ? 'grew' : 'shrank'}`,
  },
  {
    key: 'moved', name: 'Moved', tier: 2,
    applies: () => true,
    apply: (o, rng, subtle) => {
      const d = (subtle ? rng.range(20, 26) : rng.range(30, 40)) * (rng.chance(0.5) ? 1 : -1);
      return rng.chance(0.6) ? { ...o, x: o.x + d } : { ...o, y: o.y + d * 0.7 };
    },
    phrase: (o) => `the ${noun(o)} was moved`,
  },
  {
    key: 'mirrored', name: 'Mirrored', tier: 2,
    applies: (o, mode) => OBJECT_TYPES[o.type].asym && mode !== 'mirror',
    apply: (o) => ({ ...o, flip: -o.flip }),
    phrase: (o) => `the ${noun(o)} faces the other way`,
  },
  {
    key: 'count', name: 'Count changed', tier: 2,
    applies: (o) => Boolean(OBJECT_TYPES[o.type].count),
    apply: (o) => {
      const [min, max] = OBJECT_TYPES[o.type].count;
      return { ...o, count: o.count < max ? o.count + 1 : o.count - 1 };
    },
    phrase: (o, a) => `the ${noun(o)} has ${a.count} ${OBJECT_TYPES[o.type].count[2]}, not ${o.count}`,
  },
  {
    key: 'pattern', name: 'Pattern changed', tier: 3,
    applies: (o) => Boolean(OBJECT_TYPES[o.type].pattern) && area(o) >= 1500,
    apply: (o, rng) => ({ ...o, pattern: rng.pick(PATTERNS.filter((p) => p !== o.pattern)) }),
    phrase: (o, a) => `the ${noun(o)} went from ${o.pattern} to ${a.pattern}`,
  },
  {
    key: 'clock', name: 'Clock time', tier: 3,
    applies: (o) => Boolean(OBJECT_TYPES[o.type].clock),
    apply: (o, rng) => ({ ...o, clock: { h: ((o.clock.h + rng.int(3, 5) - 1) % 12) + 1, m: (o.clock.m + 30) % 60 } }),
    phrase: (o, a) => `the clock reads ${clockText(a.clock)}, not ${clockText(o.clock)}`,
  },
  {
    key: 'turned', name: 'Tilted', tier: 3,
    applies: (o) => OBJECT_TYPES[o.type].h <= 100,
    apply: (o, rng) => ({ ...o, rot: o.rot + (rng.chance(0.5) ? 0.42 : -0.42) }),
    phrase: (o) => `the ${noun(o)} is leaning`,
  },
  {
    key: 'shadow', name: 'Shadow mismatch', tier: 3,
    applies: (o) => o.shadow !== 0 && area(o) >= 1100 && !o.rot && o.type !== 'lighthouse',
    apply: (o) => ({ ...o, shadow: -o.shadow }),
    phrase: (o) => `the ${noun(o)}'s shadow falls toward the light`,
  },
  {
    key: 'detail', name: 'Detail swapped', tier: 3,
    applies: (o) => Boolean(OBJECT_TYPES[o.type].variant),
    apply: (o) => ({ ...o, variant: 1 - o.variant }),
    phrase: (o) => `the ${noun(o)}'s ${OBJECT_TYPES[o.type].variant} is different`,
  },
];

export const KIND_BY_KEY = Object.fromEntries(DIFFERENCE_KINDS.map((k) => [k.key, k]));
