import { SWATCH as S } from '../wenwick-palette.js';
import { spawn } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, house, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, cobbles, glow, ground, path, skyGradient, skyline } from '../backdrop-brushes.js';
import { ARCH_COVER, archFrame } from '../foreground-framing.js';

export const MARKET_DAY = {
  key: 'market',
  name: 'Market Day on Quill Square',
  light: 'noon',
  backdrop(ctx) {
    skyGradient(ctx, ['#8fcbe6', '#cfe8ef', '#f4e6c8'], 262);
    glow(ctx, 470, 50, 130, '255, 244, 200', 0.7);
    cloudBand(ctx, 60, '255, 255, 255', 0.5, 8);
    skyline(ctx, 262, '#b9ab94', null, 21);
    ground(ctx, 260, 260, '#c9a97f');
    cobbles(ctx, 280);
    path(ctx, [[300, 268], [290, 380], [320, 520]], 60, '#dcc29a');
  },
  build(rng) {
    const o = [];
    skyRow(rng, o, 'cloud', 2, 40, 80, () => ({ color: S.snow }), 60, 540);
    const xs = [60, 130, 200, 400, 470, 540];
    for (const x of xs) o.push(house(rng, x + rng.range(-6, 6), 262, rng.range(0.85, 0.95)));
    for (const x of [xs[0], xs[2], xs[3], xs[5]]) o.push(spawn(rng, 'shopSign', x + 30, 232, 0.6, { color: rng.pick([S.teal, S.brick, S.plum, S.blue]) }));
    o.push(spawn(rng, 'clockTower', 300, 190, 1, { color: '#d9b38c', color2: S.teal }));
    o.push(spawn(rng, 'bunting', 150, 120, 0.85, { color: S.brick, color2: S.cream }));
    o.push(spawn(rng, 'bunting', 450, 120, 0.85, { color: S.blue, color2: S.gold }));
    skyRow(rng, o, 'balloon', 4, 50, 90, (r) => ({ color: r.pick(BRIGHT) }), 60, 540);
    skyRow(rng, o, 'gull', 2, 30, 50, () => ({ color: S.slate, color2: S.snow }), 80, 520);
    for (const x of [90, 225, 375, 510]) o.push(standing(rng, 'stall', x + rng.range(-8, 8), 375, 0.95));
    o.push(standing(rng, 'lamp', 158, 380, 0.9));
    o.push(standing(rng, 'lamp', 442, 380, 0.9));
    groundRow(rng, o, ['person', 'person', 'person', 'dog', 'person'], 420, 60, 540, 0.95);
    groundRow(rng, o, ['cart', 'cat', 'barrel', 'crate', 'bush', 'pot', 'cart', 'barrel'], 500, 50, 550);
    return o;
  },
  foreground(ctx) {
    archFrame(ctx, '#bfae94');
  },
  covers: ARCH_COVER,
};
