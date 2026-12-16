import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, house, skyRow } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, haze, ridge, shimmer, waves } from '../backdrop-brushes.js';
import { railingCover, railingFrame } from '../foreground-framing.js';

export const HARBOUR_AT_DUSK = {
  key: 'harbour',
  name: 'The Harbour at Dusk',
  light: 'dusk',
  backdrop(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#a45f7c');
    g.addColorStop(0.6, '#e9906b');
    g.addColorStop(1, '#f6c37a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 600, 300);
    glow(ctx, 330, 230, 170, '255, 214, 140', 0.7);
    cloudBand(ctx, 70, '255, 214, 190', 0.35, 4);
    cloudBand(ctx, 150, '255, 226, 196', 0.45, 3);
    ridge(ctx, 300, [[0, 250], [90, 226], [200, 244], [330, 214], [450, 240], [600, 222]], '#9b6276');
    haze(ctx, 250, 60, '255, 210, 180', 0.4);
    ground(ctx, 300, 220, '#2f5f7a');
    waves(ctx, 300, 440, 'rgba(255, 238, 210, 0.3)');
    shimmer(ctx, 330, 306, 436, 150, '255, 214, 120');
    ground(ctx, 440, 18, '#9c6f4c');
    for (let x = 20; x < 600; x += 60) {
      ctx.fillStyle = '#5a3a24';
      ctx.fillRect(x, 458, 8, 62);
      ctx.fillStyle = 'rgba(255, 214, 120, 0.25)';
      ctx.fillRect(x - 4, 470, 16, 2);
    }
  },
  build(rng) {
    const o = [];
    o.push(spawn(rng, 'sun', rng.range(280, 380), 196, 1, { color: S.gold }));
    skyRow(rng, o, 'cloud', 3, 30, 120, () => ({ color: '#fbe1c4' }));
    const lightLeft = rng.chance(0.5);
    o.push(spawn(rng, 'lighthouse', lightLeft ? 40 : 560, 225, 1, { color: S.brick, color2: S.slate, variant: 1 }));
    for (const x of spread(rng, 6, lightLeft ? 80 : 20, lightLeft ? 580 : 520, 0.15)) o.push(house(rng, x, 304, rng.range(0.8, 0.95), rng.chance(0.5)));
    o.push(spawn(rng, 'bunting', 300, 168, 1, { color: S.brick, color2: S.gold }));
    skyRow(rng, o, 'gull', 5, 60, 150, () => ({ color: S.snow, color2: S.slate }));
    for (const x of spread(rng, 4, 20, 580, 0.2)) o.push(spawn(rng, 'boat', x, rng.range(345, 385), rng.range(0.75, 0.95), { color: rng.pick(BRIGHT), color2: S.cream }));
    for (const x of spread(rng, 3, 40, 560, 0.4)) o.push(spawn(rng, 'fish', x, rng.range(412, 428), 1, { color: rng.pick([S.orange, S.gold, S.rose]) }));
    groundRow(rng, o, ['lamp', 'lamp', 'barrel', 'barrel', 'crate', 'crate', 'cat', 'person', 'person', 'dog', 'duck', 'pot'], 442, 18, 582, 0.95);
    return o;
  },
  foreground(ctx) {
    railingFrame(ctx, 500);
  },
  covers: railingCover(500),
};
