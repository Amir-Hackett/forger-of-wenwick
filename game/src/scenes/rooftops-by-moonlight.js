import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { house, skyRow } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, skyGradient, skyline } from '../backdrop-brushes.js';
import { railingCover, railingFrame } from '../foreground-framing.js';

export const ROOFTOPS_BY_MOONLIGHT = {
  key: 'rooftops',
  name: 'Rooftops by Moonlight',
  light: 'night',
  backdrop(ctx) {
    skyGradient(ctx, ['#101a3c', '#26346a', '#41508a']);
    glow(ctx, 450, 70, 150, '255, 241, 184', 0.35);
    cloudBand(ctx, 190, '91, 102, 153', 0.5, 9);
    skyline(ctx, 432, '#2b3566', 'rgba(255, 216, 107, 0.75)', 14);
    ground(ctx, 470, 50, '#4a3a4f');
  },
  build(rng) {
    const o = [];
    for (let i = 0; i < 26; i += 1) o.push(spawn(rng, 'star', rng.range(10, 590), rng.range(10, 220), 1, { color: '#fff4c8' }));
    o.push(spawn(rng, 'moon', rng.range(400, 500), 70, 1.1, { color: '#fff1b8' }));
    skyRow(rng, o, 'cloud', 2, 120, 160, () => ({ color: '#5b6699' }));
    o.push(spawn(rng, 'balloon', rng.range(80, 200), 90, 0.9, { color: S.brick }));
    o.push(spawn(rng, 'kite', rng.range(260, 340), 70, 0.8, { color: S.gold, color2: S.brick }));
    for (const x of spread(rng, 7, 0, 600, 0.12)) o.push(house(rng, x, 432, rng.range(1.0, 1.15), true));
    o.push(spawn(rng, 'washing', 160, 312, 1, { color: S.brick, color2: S.blue }));
    o.push(spawn(rng, 'washing', 440, 300, 1, { color: S.gold, color2: S.teal }));
    for (const x of spread(rng, 6, 20, 580, 0.25)) o.push(spawn(rng, 'lantern', x, rng.range(228, 262), 0.95, { color: rng.pick([S.brick, S.orange, S.gold, S.plum]) }));
    const front = spread(rng, 5, 0, 600, 0.1);
    for (const x of front) o.push(house(rng, x, 500, rng.range(1.2, 1.3), true));
    for (const x of [front[0], front[2], front[4]]) o.push(spawn(rng, 'cat', x + rng.range(-10, 10), 500 - 90 * 1.25 - 14, 0.9, { color: rng.pick([S.slate, S.orange, '#2f3d55', S.cream]) }));
    for (const x of [front[1], front[3]]) o.push(spawn(rng, 'gull', x + rng.range(-12, 12), 500 - 90 * 1.25 - 6, 0.9, { color: S.snow, color2: S.slate }));
    o.push(spawn(rng, 'owl', rng.range(230, 290), 196, 0.9, { color: S.bark }));
    o.push(spawn(rng, 'owl', rng.range(330, 380), 186, 0.85, { color: S.slate }));
    return o;
  },
  foreground(ctx) {
    railingFrame(ctx, 502);
  },
  covers: railingCover(502),
};
