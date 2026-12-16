import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { groundRow, house, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, haze, ridge, shimmer, skyGradient, tufts, waves } from '../backdrop-brushes.js';
import { BRANCH_COVER, branchFrame } from '../foreground-framing.js';

export const MILL_POND_AT_DAWN = {
  key: 'pond',
  name: 'The Mill Pond at Dawn',
  light: 'dawn',
  backdrop(ctx) {
    skyGradient(ctx, ['#c9a3c4', '#f5b8a0', '#f8d9a8'], 255);
    glow(ctx, 300, 250, 190, '255, 200, 150', 0.75);
    cloudBand(ctx, 90, '255, 214, 214', 0.45, 31);
    cloudBand(ctx, 160, '255, 226, 200', 0.4, 32);
    ridge(ctx, 255, [[0, 220], [150, 200], [300, 226], [450, 196], [600, 214]], '#a98bae');
    haze(ctx, 200, 70, '255, 222, 200', 0.6);
    ground(ctx, 255, 30, '#8fb46a');
    ground(ctx, 285, 185, '#7fa9c2');
    waves(ctx, 285, 465, 'rgba(255, 238, 220, 0.35)');
    shimmer(ctx, 300, 290, 460, 170, '255, 214, 160');
    ground(ctx, 470, 50, '#7fae58');
    tufts(ctx, 476, 516, 40, '#4f7d3c', 8);
  },
  build(rng) {
    const o = [];
    o.push(spawn(rng, 'sun', 300, 236, 1.1, { color: S.gold }));
    skyRow(rng, o, 'cloud', 2, 40, 90, () => ({ color: '#fde3d6' }), 60, 540);
    skyRow(rng, o, 'gull', 3, 110, 160, () => ({ color: S.snow, color2: S.plum }));
    o.push(standing(rng, 'windmill', 480, 268, 0.75, { color: S.cream, color2: S.brick }));
    o.push(house(rng, 120, 268, 0.75));
    for (const x of [40, 210, 380, 560]) o.push(standing(rng, 'tree', x + rng.range(-8, 8), 272, 0.7));
    for (const x of spread(rng, 3, 30, 570, 0.3)) o.push(standing(rng, 'reeds', x, 300, 0.9));
    for (const x of spread(rng, 6, 30, 570, 0.3)) o.push(spawn(rng, 'lilypad', x, rng.range(330, 450), 1, { color: S.leaf }));
    for (const x of spread(rng, 4, 60, 540, 0.3)) o.push(spawn(rng, 'duck', x, rng.range(320, 430), 1, { color: S.snow, color2: rng.pick([S.leaf, S.teal]) }));
    for (const x of spread(rng, 2, 120, 480, 0.3)) o.push(spawn(rng, 'fish', x, rng.range(380, 450), 0.95, { color: S.orange }));
    o.push(spawn(rng, 'boat', rng.range(200, 400), 360, 0.7, { color: S.teal, color2: S.cream }));
    groundRow(rng, o, ['person', 'person', 'dog', 'bench', 'reeds', 'reeds', 'bush', 'mushroom', 'beehive'], 506, 30, 570);
    return o;
  },
  foreground(ctx) {
    branchFrame(ctx, 'left', ['#88b863', '#6a994e', '#a3c97a'], 13);
  },
  covers: BRANCH_COVER.left,
};
