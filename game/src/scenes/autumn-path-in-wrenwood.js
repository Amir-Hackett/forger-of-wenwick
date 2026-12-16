import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { groundRow, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, haze, path, ridge, skyGradient, tufts } from '../backdrop-brushes.js';
import { BRANCH_COVER, branchFrame } from '../foreground-framing.js';
import { fallingLeaves } from '../weather-overlays.js';

const AUTUMN = ['#e07a3f', '#c8553d', '#e9b44c', '#a35a2c'];

export const AUTUMN_PATH = {
  key: 'wood',
  name: 'Autumn Path in Wrenwood',
  light: 'autumn',
  backdrop(ctx) {
    skyGradient(ctx, ['#e8b07c', '#f2cf9a', '#f7e6c4'], 270);
    glow(ctx, 470, 90, 150, '255, 226, 160', 0.55);
    cloudBand(ctx, 80, '255, 236, 210', 0.5, 71);
    ridge(ctx, 262, [[0, 210], [130, 180], [270, 214], [420, 176], [600, 206]], '#b9795a');
    haze(ctx, 190, 80, '247, 230, 196', 0.55);
    ground(ctx, 260, 260, '#a98a52');
    path(ctx, [[280, 262], [250, 340], [330, 420], [300, 520]], 36, '#d8b88a');
    tufts(ctx, 270, 515, 70, '#c8553d', 72);
  },
  build(rng) {
    const o = [];
    skyRow(rng, o, 'cloud', 2, 30, 90, () => ({ color: '#fbe7cc' }), 60, 400);
    skyRow(rng, o, 'gull', 3, 110, 160, () => ({ color: S.bark, color2: S.cream }));
    for (const x of spread(rng, 4, 10, 590, 0.15)) o.push(standing(rng, 'pine', x, 282, 0.9));
    for (const x of spread(rng, 5, 10, 590, 0.15)) o.push(standing(rng, 'tree', x, 330, rng.range(0.85, 1), { color: rng.pick(AUTUMN), color2: S.bark }));
    for (const x of [150, 450]) o.push(spawn(rng, 'owl', x + rng.range(-20, 20), 230, 0.85, { color: rng.pick([S.bark, S.slate]) }));
    o.push(standing(rng, 'signpost', 380, 380, 1, { color: S.cream, color2: S.gold }));
    o.push(standing(rng, 'well', 120, 392, 0.9));
    for (const x of spread(rng, 3, 60, 540, 0.3)) o.push(standing(rng, 'person', x, rng.range(420, 440), 0.95));
    for (const x of [40, 560]) o.push(standing(rng, 'tree', x, 460, 1.15, { color: rng.pick(AUTUMN), color2: S.bark }));
    groundRow(rng, o, ['mushroom', 'mushroom', 'mushroom', 'mushroom', 'dog', 'bench', 'bush', 'barrel', 'lamp', 'cat'], 506, 60, 540);
    return o;
  },
  foreground(ctx) {
    fallingLeaves(ctx);
    branchFrame(ctx, 'left', AUTUMN, 3);
  },
  covers: BRANCH_COVER.left,
};
