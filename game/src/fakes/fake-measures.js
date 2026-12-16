import { OBJECT_TYPES } from '../object-types.js';

export const PATTERNS = ['plain', 'stripes', 'dots', 'checks', 'bands'];
export const FAIR_RECOLOUR = 130;

export const noun = (o) => OBJECT_TYPES[o.type].noun;
export const typeOf = (o) => OBJECT_TYPES[o.type];
export const area = (o) => OBJECT_TYPES[o.type].w * OBJECT_TYPES[o.type].h * o.s * o.s;

function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function colourDistance(a, b) {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}
