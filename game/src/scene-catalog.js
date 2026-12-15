// The six paintings of Wenwick. Each recipe lays out dozens of objects from a seed, back to
// front, so one scene replays exactly and a new seed hangs a new arrangement of the same place.
import { SWATCH as S } from './wenwick-palette.js';
import { spawn, spread } from './scene-object-spawner.js';

const WALLS = [S.cream, S.rose, S.sky, S.gold, S.snow, '#d9b38c'];
const ROOFS = [S.brick, S.slate, S.teal, S.plum, S.bark];
const BRIGHT = [S.brick, S.gold, S.teal, S.blue, S.plum, S.orange, S.leaf];

function house(rng, x, bottom, s, lit = false) {
  return spawn(rng, 'house', x, bottom - 45 * s, s, { color: rng.pick(WALLS), color2: rng.pick(ROOFS), lit });
}

function sky(rng, list, type, n, y0, y1, extra) {
  for (const x of spread(rng, n, 30, 570, 0.35)) list.push(spawn(rng, type, x, rng.range(y0, y1), rng.range(0.85, 1.1), extra(rng)));
}

export const SCENES = [
  {
    key: 'harbour',
    name: 'The Harbour at Dusk',
    build(rng) {
      const o = [];
      o.push(spawn(rng, 'sun', rng.range(260, 420), 70, 1, { color: S.gold }));
      sky(rng, o, 'cloud', 3, 30, 120, () => ({ color: '#fbe1c4' }));
      const lightLeft = rng.chance(0.5);
      o.push(spawn(rng, 'lighthouse', lightLeft ? 40 : 560, 225, 1, { color: S.brick, color2: S.slate }));
      for (const x of spread(rng, 6, lightLeft ? 80 : 20, lightLeft ? 580 : 520, 0.15)) o.push(house(rng, x, 304, rng.range(0.8, 0.95)));
      o.push(spawn(rng, 'bunting', 300, 168, 1, { color: S.brick, color2: S.gold }));
      sky(rng, o, 'gull', 5, 60, 150, () => ({ color: S.snow, color2: S.slate }));
      for (const x of spread(rng, 4, 20, 580, 0.2)) o.push(spawn(rng, 'boat', x, rng.range(345, 385), rng.range(0.75, 0.95), { color: rng.pick(BRIGHT), color2: S.cream }));
      for (const x of spread(rng, 3, 40, 560, 0.4)) o.push(spawn(rng, 'fish', x, rng.range(412, 428), 1, { color: rng.pick([S.orange, S.gold, S.rose]) }));
      const pier = spread(rng, 10, 20, 580, 0.2);
      const kinds = rng.shuffle(['lamp', 'lamp', 'lamp', 'barrel', 'barrel', 'barrel', 'crate', 'crate', 'cat', 'duck']);
      pier.forEach((x, i) => {
        const k = kinds[i];
        const hgt = { lamp: 96, barrel: 38, crate: 34, cat: 46, duck: 28 }[k];
        o.push(spawn(rng, k, x, 442 - (hgt / 2) * 0.95, 0.95, { color: k === 'lamp' ? S.slate : k === 'cat' ? rng.pick([S.orange, S.slate, S.cream]) : k === 'duck' ? S.snow : S.bark, color2: S.leaf, variant: k === 'lamp' ? 1 : rng.int(0, 1) }));
      });
      return o;
    },
  },
  {
    key: 'market',
    name: 'Market Day on Quill Square',
    build(rng) {
      const o = [];
      sky(rng, o, 'cloud', 2, 30, 80, () => ({ color: S.snow }));
      for (const x of [40, 120, 200, 400, 480, 560]) o.push(house(rng, x + rng.range(-8, 8), 262, rng.range(0.85, 1)));
      o.push(spawn(rng, 'clockTower', 300, 190, 1, { color: '#d9b38c', color2: S.teal }));
      o.push(spawn(rng, 'bunting', 140, 120, 0.95, { color: S.brick, color2: S.cream }));
      o.push(spawn(rng, 'bunting', 460, 120, 0.95, { color: S.blue, color2: S.gold }));
      sky(rng, o, 'balloon', 4, 40, 90, (r) => ({ color: r.pick(BRIGHT) }));
      sky(rng, o, 'gull', 2, 30, 60, () => ({ color: S.slate, color2: S.snow }));
      for (const x of [80, 225, 375, 520]) o.push(spawn(rng, 'stall', x + rng.range(-10, 10), 330, rng.range(0.9, 1), { color: rng.pick(BRIGHT), color2: S.leaf }));
      o.push(spawn(rng, 'lamp', 150, 340, 0.9, { color: S.slate }));
      o.push(spawn(rng, 'lamp', 450, 340, 0.9, { color: S.slate }));
      const front = rng.shuffle(['cart', 'cart', 'cat', 'cat', 'barrel', 'barrel', 'barrel', 'crate', 'crate', 'bush', 'bush', 'pot']);
      spread(rng, 6, 20, 580, 0.25).forEach((x, i) => o.push(frontThing(rng, front[i], x, 430)));
      spread(rng, 6, 20, 580, 0.25).forEach((x, i) => o.push(frontThing(rng, front[i + 6], x, 492)));
      return o;
    },
  },
  {
    key: 'orchard',
    name: 'Bramblecote Orchard',
    build(rng) {
      const o = [];
      o.push(spawn(rng, 'sun', rng.range(60, 200), 64, 1, { color: S.gold }));
      sky(rng, o, 'cloud', 3, 30, 110, () => ({ color: S.snow }));
      o.push(spawn(rng, 'kite', rng.range(260, 340), 120, 0.9, { color: S.brick, color2: S.gold }));
      sky(rng, o, 'gull', 3, 140, 200, () => ({ color: S.slate, color2: S.snow }));
      o.push(spawn(rng, 'windmill', 480, 238, 1, { color: S.cream, color2: S.brick }));
      o.push(house(rng, 100, 310, 0.85));
      for (const x of [210, 300, 380]) o.push(spawn(rng, 'tree', x + rng.range(-10, 10), 286, rng.range(0.75, 0.85), { color: S.leaf, color2: S.brick }));
      for (const x of spread(rng, 4, 20, 580, 0.25)) o.push(spawn(rng, 'sheep', x, rng.range(350, 380), rng.range(0.9, 1), { color: S.snow }));
      for (const x of [60, 230, 420]) o.push(spawn(rng, 'tree', x + rng.range(-12, 12), 400, rng.range(1.05, 1.2), { color: S.moss, color2: S.brick }));
      for (const x of spread(rng, 3, 20, 580, 0.3)) o.push(spawn(rng, 'butterfly', x, rng.range(300, 330), 0.9, { color: rng.pick([S.orange, S.plum, S.blue]), color2: S.gold }));
      o.push(spawn(rng, 'signpost', 540, 410, 1, { color: S.cream, color2: S.gold }));
      const front = rng.shuffle(['beehive', 'beehive', 'beehive', 'bush', 'bush', 'mushroom', 'mushroom', 'reeds']);
      spread(rng, 8, 20, 580, 0.2).forEach((x, i) => o.push(frontThing(rng, front[i], x, 492)));
      return o;
    },
  },
  {
    key: 'rooftops',
    name: 'Rooftops by Moonlight',
    build(rng) {
      const o = [];
      for (let i = 0; i < 26; i += 1) o.push(spawn(rng, 'star', rng.range(10, 590), rng.range(10, 220), 1, { color: '#fff4c8' }));
      o.push(spawn(rng, 'moon', rng.range(380, 520), 70, 1.1, { color: '#fff1b8' }));
      sky(rng, o, 'cloud', 2, 120, 170, () => ({ color: '#5b6699' }));
      o.push(spawn(rng, 'balloon', rng.range(80, 220), 90, 0.9, { color: S.brick }));
      for (const x of spread(rng, 7, 0, 600, 0.12)) o.push(house(rng, x, 432, rng.range(1.0, 1.15), true));
      o.push(spawn(rng, 'washing', 160, 312, 1, { color: S.brick, color2: S.blue }));
      o.push(spawn(rng, 'washing', 440, 300, 1, { color: S.gold, color2: S.teal }));
      for (const x of spread(rng, 6, 20, 580, 0.25)) o.push(spawn(rng, 'lantern', x, rng.range(228, 262), 0.95, { color: rng.pick([S.brick, S.orange, S.gold, S.plum]) }));
      o.push(spawn(rng, 'kite', rng.range(260, 340), 70, 0.8, { color: S.gold, color2: S.brick }));
      const front = spread(rng, 5, 0, 600, 0.1);
      for (const x of front) o.push(house(rng, x, 500, rng.range(1.2, 1.35), true));
      for (const x of [front[0], front[2], front[4]]) o.push(spawn(rng, 'cat', x + rng.range(-10, 10), 500 - 90 * 1.27 - 14, 0.9, { color: rng.pick([S.slate, S.orange, '#2f3d55', S.cream]) }));
      o.push(spawn(rng, 'owl', rng.range(230, 290), 196, 0.9, { color: S.bark }));
      o.push(spawn(rng, 'owl', rng.range(330, 380), 186, 0.85, { color: S.slate }));
      for (const x of [front[1], front[3]]) o.push(spawn(rng, 'gull', x + rng.range(-12, 12), 500 - 90 * 1.27 - 6, 0.9, { color: S.snow, color2: S.slate }));
      return o;
    },
  },
  {
    key: 'frost',
    name: 'Frost Fair on Mere Lake',
    build(rng) {
      const o = [];
      sky(rng, o, 'cloud', 2, 30, 90, () => ({ color: S.snow }));
      sky(rng, o, 'gull', 2, 100, 140, () => ({ color: S.slate, color2: S.snow }));
      o.push(spawn(rng, 'bunting', 300, 150, 1.6, { color: S.brick, color2: S.teal }));
      for (const x of spread(rng, 4, 60, 540, 0.15)) o.push(spawn(rng, 'lantern', x, 196, 0.85, { color: rng.pick([S.brick, S.gold, S.orange]) }));
      for (const x of spread(rng, 7, 0, 600, 0.2)) o.push(spawn(rng, 'pine', x, 200, rng.range(0.85, 1), { color: S.moss }));
      for (const x of spread(rng, 3, 60, 540, 0.25)) o.push(spawn(rng, 'flag', x, 262, 0.8, { color: rng.pick(BRIGHT) }));
      for (const x of spread(rng, 3, 120, 480, 0.2)) o.push(spawn(rng, 'hut', x, rng.range(338, 352), 1, { color: rng.pick([S.brick, S.blue, S.gold]) }));
      for (const x of spread(rng, 2, 160, 440, 0.3)) o.push(spawn(rng, 'fish', x, 398, 0.9, { color: S.slate }));
      for (const x of [26, 574]) o.push(spawn(rng, 'pine', x, 330, 1.25, { color: S.moss }));
      for (const x of spread(rng, 2, 150, 450, 0.3)) o.push(spawn(rng, 'duck', x, 436, 0.9, { color: S.snow, color2: S.teal }));
      const front = rng.shuffle(['snowman', 'snowman', 'snowman', 'sled', 'sled', 'sled', 'lamp', 'duck', 'barrel', 'signpost']);
      spread(rng, 10, 24, 576, 0.15).forEach((x, i) => o.push(frontThing(rng, front[i], x, 498)));
      return o;
    },
  },
  {
    key: 'glasshouse',
    name: 'The Old Glasshouse',
    build(rng) {
      const o = [];
      for (const x of spread(rng, 4, 40, 560, 0.25)) o.push(spawn(rng, 'lantern', x, 82, 1, { color: rng.pick([S.brick, S.gold, S.plum, S.teal]) }));
      sky(rng, o, 'butterfly', 3, 120, 150, (r) => ({ color: r.pick([S.orange, S.plum, S.blue]), color2: S.gold }));
      const top = rng.shuffle(['pot', 'pot', 'pot', 'pot', 'jar', 'jar', 'pot', 'owl']);
      spread(rng, 8, 10, 590, 0.15).forEach((x, i) => o.push(shelfThing(rng, top[i], x, 200)));
      sky(rng, o, 'butterfly', 2, 262, 290, (r) => ({ color: r.pick([S.orange, S.rose, S.blue]), color2: S.cream }));
      const mid = rng.shuffle(['jar', 'jar', 'jar', 'jar', 'pot', 'pot', 'mushroom', 'can']);
      spread(rng, 8, 10, 590, 0.15).forEach((x, i) => o.push(shelfThing(rng, mid[i], x, 340)));
      const floor = rng.shuffle(['pot', 'pot', 'can', 'cat', 'crate', 'mushroom', 'mushroom', 'barrel']);
      spread(rng, 8, 20, 580, 0.2).forEach((x, i) => o.push(frontThing(rng, floor[i], x, 492, 1.15)));
      return o;
    },
  },
];

const HEIGHTS = { signpost: 66, cart: 50, cat: 46, barrel: 38, crate: 34, bush: 32, pot: 56, beehive: 46, mushroom: 36, reeds: 40, snowman: 72, sled: 26, lamp: 96, duck: 28, can: 36, jar: 46, owl: 42 };

function colorsFor(rng, type) {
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
    default: return { color: rng.pick(BRIGHT), color2: rng.pick([S.leaf, S.gold, S.cream]) };
  }
}

function frontThing(rng, type, x, bottom, scale = 1) {
  const s = scale * rng.range(0.95, 1.05);
  return spawn(rng, type, x, bottom - (HEIGHTS[type] / 2) * s, s, colorsFor(rng, type));
}

function shelfThing(rng, type, x, shelfTop) {
  const s = rng.range(0.9, 1);
  return spawn(rng, type, x, shelfTop - (HEIGHTS[type] / 2) * s, s, colorsFor(rng, type));
}
