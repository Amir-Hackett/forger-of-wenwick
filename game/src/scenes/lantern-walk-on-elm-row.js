import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { groundRow, house, standing } from '../scene-layout-helpers.js';
import { cobbles, glow, ground, skyGradient, skyline } from '../backdrop-brushes.js';
import { ARCH_COVER, archFrame } from '../foreground-framing.js';
import { fireflies } from '../weather-overlays.js';

export const LANTERN_WALK = {
  key: 'lanterns',
  name: 'Lantern Walk on Elm Row',
  light: 'evening',
  backdrop(ctx) {
    skyGradient(ctx, ['#1d2350', '#3c3f7a', '#7b5a8a'], 340);
    glow(ctx, 120, 90, 120, '255, 241, 184', 0.35);
    skyline(ctx, 330, '#2f3466', 'rgba(255, 216, 107, 0.8)', 51);
    ground(ctx, 330, 190, '#5b4a5e');
    cobbles(ctx, 340, 'rgba(0, 0, 0, 0.25)');
    glow(ctx, 300, 420, 160, '255, 200, 110', 0.3);
  },
  build(rng) {
    const o = [];
    for (let i = 0; i < 16; i += 1) o.push(spawn(rng, 'star', rng.range(40, 560), rng.range(40, 150), 1, { color: '#fff4c8' }));
    o.push(spawn(rng, 'moon', 120, 90, 1, { color: '#fff1b8' }));
    for (const x of spread(rng, 6, 30, 570, 0.1)) o.push(house(rng, x, 334, rng.range(0.95, 1.05), true));
    for (const x of spread(rng, 5, 50, 550, 0.12)) o.push(spawn(rng, 'lantern', x, 170, 0.9, { color: rng.pick([S.brick, S.orange, S.gold, S.plum]) }));
    for (const x of spread(rng, 4, 90, 510, 0.12)) o.push(spawn(rng, 'lantern', x, 214, 0.85, { color: rng.pick([S.brick, S.orange, S.gold, S.teal]) }));
    o.push(spawn(rng, 'owl', rng.range(380, 500), 120, 0.85, { color: S.bark }));
    o.push(standing(rng, 'fountain', 300, 430, 1));
    for (const x of [70, 530]) o.push(standing(rng, 'tree', x, 420, 1.05, { color: S.moss, color2: S.gold }));
    for (const x of [180, 420]) o.push(standing(rng, 'lamp', x, 420, 0.95));
    groundRow(rng, o, ['person', 'person', 'person', 'person', 'dog', 'bench', 'bench', 'cat', 'pot', 'barrel'], 500, 40, 560);
    return o;
  },
  foreground(ctx) {
    fireflies(ctx);
    archFrame(ctx, '#6f6478');
  },
  covers: ARCH_COVER,
};
