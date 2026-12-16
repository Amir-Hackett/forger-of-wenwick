import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { groundRow, house, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, fence, glow, ground, haze, path, ridge, skyGradient, tufts } from '../backdrop-brushes.js';
import { BRANCH_COVER, branchFrame } from '../foreground-framing.js';

export const BRAMBLECOTE_ORCHARD = {
  key: 'orchard',
  name: 'Bramblecote Orchard',
  light: 'morning',
  backdrop(ctx) {
    skyGradient(ctx, ['#8fcbe6', '#cfe8ef', '#eef4dc'], 300);
    glow(ctx, 120, 70, 120, '255, 240, 190', 0.6);
    cloudBand(ctx, 140, '255, 255, 255', 0.4, 2);
    ridge(ctx, 280, [[0, 230], [140, 200], [260, 226], [400, 196], [600, 230]], '#a8c3a0');
    haze(ctx, 200, 90, '238, 244, 220', 0.5);
    ctx.fillStyle = '#88b863';
    ctx.beginPath();
    ctx.ellipse(160, 330, 330, 110, 0, Math.PI, 0);
    ctx.fill();
    ground(ctx, 330, 190, '#7fae58');
    fence(ctx, 306);
    path(ctx, [[100, 330], [180, 400], [330, 450], [380, 520]], 26, '#d9c08c');
    tufts(ctx, 340, 515, 70, '#4f7d3c', 6);
  },
  build(rng) {
    const o = [];
    o.push(spawn(rng, 'sun', rng.range(80, 180), 64, 1, { color: S.gold }));
    skyRow(rng, o, 'cloud', 3, 30, 110, () => ({ color: S.snow }), 220, 570);
    o.push(spawn(rng, 'kite', rng.range(260, 340), 120, 0.9, { color: S.brick, color2: S.gold }));
    skyRow(rng, o, 'gull', 3, 150, 200, () => ({ color: S.slate, color2: S.snow }));
    o.push(spawn(rng, 'windmill', 480, 238, 1, { color: S.cream, color2: S.brick }));
    o.push(house(rng, 100, 310, 0.85));
    for (const x of [210, 300, 380]) o.push(standing(rng, 'tree', x + rng.range(-10, 10), 320, 0.8));
    for (const x of spread(rng, 4, 20, 580, 0.25)) o.push(standing(rng, 'sheep', x, rng.range(375, 395), 0.95, { color: S.snow }));
    for (const x of [60, 230, 420]) o.push(standing(rng, 'tree', x + rng.range(-12, 12), 440, 1.12, { color: S.moss }));
    skyRow(rng, o, 'butterfly', 3, 296, 330, (r) => ({ color: r.pick([S.orange, S.plum, S.blue]), color2: S.gold }));
    o.push(standing(rng, 'signpost', 540, 444, 1, { color: S.cream, color2: S.gold }));
    o.push(standing(rng, 'person', 320, 450, 1));
    groundRow(rng, o, ['beehive', 'beehive', 'beehive', 'bush', 'bush', 'mushroom', 'mushroom', 'reeds', 'dog'], 505);
    return o;
  },
  foreground(ctx) {
    branchFrame(ctx, 'right', ['#6a994e', '#88b863', '#3f6b3a'], 4);
  },
  covers: BRANCH_COVER.right,
};
