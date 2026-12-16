import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, house, standing } from '../scene-layout-helpers.js';
import { cloudBand, cobbles, ground, puddles, shimmer, skyGradient, skyline } from '../backdrop-brushes.js';
import { AWNING_COVER, awningFrame } from '../foreground-framing.js';
import { rain } from '../weather-overlays.js';

export const COBBLERS_LANE = {
  key: 'lane',
  name: "Cobbler's Lane in the Rain",
  light: 'rain',
  backdrop(ctx) {
    skyGradient(ctx, ['#5f6e85', '#8f9cad', '#b3bcc6'], 300);
    cloudBand(ctx, 70, '70, 80, 100', 0.6, 17);
    cloudBand(ctx, 110, '90, 100, 120', 0.5, 18);
    skyline(ctx, 300, '#76819a', 'rgba(255, 216, 107, 0.6)', 23);
    ground(ctx, 300, 220, '#6f7a8c');
    cobbles(ctx, 312, 'rgba(20, 24, 40, 0.3)');
    puddles(ctx, [[110, 470, 40], [300, 440, 34], [470, 486, 46], [210, 505, 28], [520, 420, 26]]);
    for (const x of [140, 300, 460]) shimmer(ctx, x, 330, 470, 40, '255, 216, 107');
  },
  build(rng) {
    const o = [];
    for (const x of spread(rng, 6, 10, 590, 0.1)) o.push(house(rng, x, 306, rng.range(1.05, 1.15), true));
    for (const x of spread(rng, 4, 60, 540, 0.15)) o.push(spawn(rng, 'shopSign', x, rng.range(236, 252), 0.75, { color: rng.pick([S.teal, S.brick, S.plum, S.gold]) }));
    for (const x of [140, 300, 460]) o.push(standing(rng, 'lamp', x, 340, 0.95));
    const walkers = spread(rng, 4, 70, 530, 0.25);
    for (const x of walkers) {
      const s = rng.range(0.95, 1.05);
      o.push(standing(rng, 'person', x, 432, s));
      o.push(spawn(rng, 'umbrella', x + 4, 432 - 58 * s + 4, s, { color: rng.pick(BRIGHT) }));
    }
    groundRow(rng, o, ['cat', 'cat', 'barrel', 'barrel', 'crate', 'crate', 'dog', 'bench', 'pot', 'pot', 'person'], 508, 24, 576);
    return o;
  },
  foreground(ctx) {
    rain(ctx);
    awningFrame(ctx, [S.brick, S.cream]);
  },
  covers: AWNING_COVER,
};
