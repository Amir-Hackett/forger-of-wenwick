import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, skyRow, standing } from '../scene-layout-helpers.js';
import { ground, haze, ridge, skyGradient, tufts } from '../backdrop-brushes.js';
import { BRANCH_COVER, branchFrame } from '../foreground-framing.js';
import { snowfall } from '../weather-overlays.js';

export const FROST_FAIR = {
  key: 'frost',
  name: 'Frost Fair on Mere Lake',
  light: 'snow',
  backdrop(ctx) {
    skyGradient(ctx, ['#a9c8e0', '#dbe8f1', '#f6f1e7'], 232);
    ridge(ctx, 232, [[0, 170], [110, 120], [210, 168], [320, 110], [430, 160], [520, 126], [600, 150]], '#7f9cc0', '#f6f1e7');
    haze(ctx, 160, 80, '246, 241, 231', 0.6);
    ground(ctx, 230, 290, '#e6f0f5');
    ctx.fillStyle = '#b8d6e6';
    ctx.beginPath();
    ctx.ellipse(300, 400, 270, 90, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i += 1) {
      ctx.beginPath();
      ctx.arc(140 + i * 40, 380 + (i % 3) * 22, 26, 0.2, 1.4);
      ctx.stroke();
    }
    tufts(ctx, 240, 300, 30, 'rgba(120, 150, 170, 0.6)', 4);
  },
  build(rng) {
    const o = [];
    skyRow(rng, o, 'cloud', 2, 30, 80, () => ({ color: S.snow }), 200, 570);
    skyRow(rng, o, 'gull', 2, 96, 130, () => ({ color: S.slate, color2: S.snow }), 200, 560);
    o.push(spawn(rng, 'bunting', 300, 150, 1.6, { color: S.brick, color2: S.teal }));
    for (const x of spread(rng, 4, 60, 540, 0.15)) o.push(spawn(rng, 'lantern', x, 196, 0.85, { color: rng.pick([S.brick, S.gold, S.orange]) }));
    for (const x of spread(rng, 7, 0, 600, 0.2)) o.push(standing(rng, 'pine', x, 243, rng.range(0.85, 1)));
    for (const x of spread(rng, 3, 60, 540, 0.15)) o.push(standing(rng, 'flag', x, 298, 0.8, { color: rng.pick(BRIGHT) }));
    for (const x of spread(rng, 3, 120, 480, 0.2)) o.push(standing(rng, 'hut', x, rng.range(360, 372), 1, { color: rng.pick([S.brick, S.blue, S.gold]) }));
    for (const x of spread(rng, 3, 140, 460, 0.3)) o.push(standing(rng, 'person', x, rng.range(428, 446), 0.9));
    for (const x of spread(rng, 2, 160, 440, 0.3)) o.push(spawn(rng, 'fish', x, 398, 0.9, { color: S.slate }));
    for (const x of [26, 574]) o.push(standing(rng, 'pine', x, 384, 1.25));
    groundRow(rng, o, ['snowman', 'snowman', 'snowman', 'sled', 'sled', 'sled', 'lamp', 'duck', 'barrel', 'signpost', 'dog'], 500, 24, 576);
    return o;
  },
  foreground(ctx) {
    branchFrame(ctx, 'left', ['#3f6b3a', '#f6f1e7', '#5c8a52'], 9);
    snowfall(ctx);
  },
  covers: BRANCH_COVER.left,
};
