// Makes one scene object with seeded, in-palette defaults for every trait its type has, so a
// scene description is plain data the painter, the fakes and the hit test all share.
import { OBJECT_TYPES } from './object-types.js';

const PATTERNS = ['plain', 'stripes', 'dots', 'checks', 'bands'];

export function spawn(rng, type, x, y, s, extra = {}) {
  const kind = OBJECT_TYPES[type];
  const o = {
    type,
    x,
    y,
    s,
    flip: kind.asym && rng.chance(0.5) ? -1 : 1,
    rot: 0,
    color: '#c8553d',
    color2: '#3d6b9e',
    pattern: kind.pattern && rng.chance(0.4) ? rng.pick(PATTERNS.slice(1)) : 'plain',
    count: kind.count ? rng.int(kind.count[0], kind.count[1]) : 0,
    variant: kind.variant ? rng.int(0, 1) : 0,
    clock: { h: rng.int(1, 12), m: rng.pick([0, 15, 30, 45]) },
    blade: rng.range(0, Math.PI),
    lit: false,
    shadow: kind.ground ? 1 : 0,
  };
  return Object.assign(o, extra);
}

/** Evenly spread n positions across [from, to] with seeded jitter. */
export function spread(rng, n, from, to, jitter = 0.3) {
  const step = (to - from) / n;
  const out = [];
  for (let i = 0; i < n; i += 1) out.push(from + step * (i + 0.5) + rng.range(-jitter, jitter) * step);
  return out;
}
