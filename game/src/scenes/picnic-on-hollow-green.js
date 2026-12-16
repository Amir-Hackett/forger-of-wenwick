import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, haze, path, ridge, skyGradient, tufts } from '../backdrop-brushes.js';
import { BRANCH_COVER, branchFrame } from '../foreground-framing.js';

export const PICNIC_ON_HOLLOW_GREEN = {
  key: 'green',
  name: 'Picnic on Hollow Green',
  light: 'afternoon',
  backdrop(ctx) {
    skyGradient(ctx, ['#86c3e8', '#c7e6f2', '#f2f4dc'], 280);
    glow(ctx, 90, 70, 130, '255, 236, 180', 0.6);
    cloudBand(ctx, 120, '255, 255, 255', 0.45, 61);
    ridge(ctx, 270, [[0, 236], [120, 214], [260, 240], [400, 210], [600, 236]], '#8fb39a');
    haze(ctx, 210, 70, '242, 244, 220', 0.5);
    ground(ctx, 268, 252, '#86b85c');
    path(ctx, [[600, 300], [420, 340], [260, 420], [180, 520]], 30, '#e1cb98');
    tufts(ctx, 280, 515, 90, '#4f7d3c', 62);
  },
  build(rng) {
    const o = [];
    skyRow(rng, o, 'cloud', 3, 30, 100, () => ({ color: S.snow }), 200, 570);
    skyRow(rng, o, 'kite', 3, 90, 150, (r) => ({ color: r.pick(BRIGHT), color2: S.gold }), 60, 420);
    skyRow(rng, o, 'balloon', 2, 170, 200, (r) => ({ color: r.pick(BRIGHT) }), 300, 560);
    skyRow(rng, o, 'gull', 2, 200, 230, () => ({ color: S.slate, color2: S.snow }), 60, 300);
    for (const x of spread(rng, 5, 10, 590, 0.2)) o.push(standing(rng, 'tree', x, 290, 0.8));
    o.push(standing(rng, 'well', rng.range(440, 520), 352, 0.95));
    for (const x of spread(rng, 3, 40, 560, 0.2)) o.push(spawn(rng, 'blanket', x, rng.range(380, 400), 1, { color: rng.pick([S.brick, S.blue, S.plum]), pattern: 'checks' }));
    for (const x of spread(rng, 4, 40, 560, 0.25)) o.push(standing(rng, 'person', x, 372, 0.9));
    skyRow(rng, o, 'butterfly', 4, 300, 340, (r) => ({ color: r.pick([S.orange, S.plum, S.blue]), color2: S.gold }));
    groundRow(rng, o, ['dog', 'dog', 'bench', 'bush', 'bush', 'mushroom', 'mushroom', 'person', 'pot', 'sheep'], 500, 24, 576);
    return o;
  },
  foreground(ctx) {
    branchFrame(ctx, 'right', ['#6a994e', '#3f6b3a', '#88b863'], 21);
  },
  covers: BRANCH_COVER.right,
};
