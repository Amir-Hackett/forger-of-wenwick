import { SKIN, SWATCH as S } from './wenwick-palette.js';
import { OBJECT_TYPES } from './object-types.js';
import { spawn, spread } from './scene-object-spawner.js';

export const WALLS = [S.cream, S.rose, S.sky, S.gold, S.snow, '#d9b38c'];
export const ROOFS = [S.brick, S.slate, S.teal, S.plum, S.bark];
export const BRIGHT = [S.brick, S.gold, S.teal, S.blue, S.plum, S.orange, S.leaf];

export function house(rng, x, bottom, s, lit = false) {
  return spawn(rng, 'house', x, bottom - 45 * s, s, { color: rng.pick(WALLS), color2: rng.pick(ROOFS), lit });
}

export function skyRow(rng, list, type, n, y0, y1, colours, from = 30, to = 570) {
  for (const x of spread(rng, n, from, to, 0.35)) list.push(spawn(rng, type, x, rng.range(y0, y1), rng.range(0.85, 1.1), colours(rng)));
}

export function colorsFor(rng, type) {
  switch (type) {
    case 'cat': return { color: rng.pick([S.orange, S.slate, S.cream, '#2f3d55']) };
    case 'barrel': return { color: S.bark };
    case 'crate': return { color: '#c9935f' };
    case 'bush': return { color: rng.pick([S.rose, S.gold, S.snow, S.plum]), color2: S.leaf };
    case 'pot': return { color: rng.pick([S.brick, S.blue, S.teal, S.cream]), color2: rng.pick([S.rose, S.gold, S.plum, S.orange]) };
    case 'jar': return { color: rng.pick([S.brick, S.plum, S.orange, S.gold]), color2: rng.pick([S.cream, S.teal]) };
    case 'beehive': return { color: S.gold };
    case 'mushroom': return { color: rng.pick([S.brick, S.orange, S.plum]) };
    case 'snowman': return { color: rng.pick([S.brick, S.teal, S.blue]), color2: rng.pick([S.gold, S.plum]) };
    case 'lamp': return { color: S.slate, variant: 1 };
    case 'duck': return { color: S.snow, color2: S.leaf };
    case 'owl': return { color: S.bark };
    case 'person': return { color: rng.pick(BRIGHT), color2: rng.pick([S.bark, S.slate, S.gold, S.brick]), skin: rng.pick(SKIN) };
    case 'dog': return { color: rng.pick([S.cream, S.bark, S.orange, S.snow]), color2: S.bark };
    case 'bench': return { color: rng.pick([S.leaf, S.brick, S.bark]) };
    case 'well': return { color: rng.pick([S.brick, S.teal]), color2: S.bark };
    case 'fountain': return { color: '#c9bfae' };
    case 'umbrella': return { color: rng.pick(BRIGHT) };
    case 'blanket': return { color: rng.pick([S.brick, S.blue, S.teal, S.plum]), pattern: 'checks' };
    case 'lilypad': return { color: S.leaf };
    case 'shopSign': return { color: rng.pick([S.teal, S.brick, S.plum, S.blue]) };
    case 'tree': return { color: rng.pick([S.leaf, S.moss]), color2: S.brick };
    case 'pine': return { color: S.moss };
    case 'reeds': return { color: S.bark };
    default: return { color: rng.pick(BRIGHT), color2: rng.pick([S.leaf, S.gold, S.cream]) };
  }
}

export function standing(rng, type, x, bottom, scale = 1, extra = {}) {
  const s = scale * rng.range(0.95, 1.05);
  return spawn(rng, type, x, bottom - (OBJECT_TYPES[type].h / 2) * s, s, { ...colorsFor(rng, type), ...extra });
}

export function groundRow(rng, list, types, bottom, from = 20, to = 580, scale = 1) {
  const mix = rng.shuffle(types);
  spread(rng, mix.length, from, to, 0.2).forEach((x, i) => list.push(standing(rng, mix[i], x, bottom, scale)));
}
