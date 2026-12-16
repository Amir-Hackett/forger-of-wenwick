import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { BRIGHT, groundRow, skyRow, standing } from '../scene-layout-helpers.js';
import { cloudBand, glow, ground, skyGradient, skyline, tufts, waves } from '../backdrop-brushes.js';
import { railingCover, railingFrame } from '../foreground-framing.js';
import { INK } from '../wenwick-palette.js';

function stoneBridge(ctx) {
  ctx.fillStyle = '#c4b59c';
  ctx.fillRect(0, 300, 600, 40);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(-2, 300, 604, 40);
  ctx.fillStyle = '#3f6f8c';
  for (const x of [100, 300, 500]) {
    ctx.beginPath();
    ctx.ellipse(x, 340, 70, 26, 0, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(43, 29, 20, 0.3)';
  for (let x = 0; x < 600; x += 30) ctx.strokeRect(x, 300, 30, 14);
}

export const BRIDGE_FAIR = {
  key: 'bridge',
  name: 'The Bridge Fair on the Wenn',
  light: 'noon',
  backdrop(ctx) {
    skyGradient(ctx, ['#7fc0e4', '#bfe2f0', '#eef6f0'], 300);
    glow(ctx, 90, 60, 120, '255, 244, 200', 0.6);
    cloudBand(ctx, 90, '255, 255, 255', 0.5, 41);
    skyline(ctx, 300, '#a9b8c4', null, 42);
    ground(ctx, 300, 160, '#3f6f8c');
    waves(ctx, 340, 455, 'rgba(255, 255, 255, 0.3)');
    stoneBridge(ctx);
    ground(ctx, 455, 65, '#7fae58');
    tufts(ctx, 462, 500, 40, '#4f7d3c', 12);
  },
  build(rng) {
    const o = [];
    skyRow(rng, o, 'cloud', 3, 30, 110, () => ({ color: S.snow }), 160, 570);
    skyRow(rng, o, 'gull', 3, 120, 170, () => ({ color: S.snow, color2: S.slate }));
    o.push(spawn(rng, 'bunting', 150, 150, 1, { color: S.brick, color2: S.gold }));
    o.push(spawn(rng, 'bunting', 450, 150, 1, { color: S.teal, color2: S.cream }));
    skyRow(rng, o, 'balloon', 3, 180, 220, (r) => ({ color: r.pick(BRIGHT) }), 60, 540);
    for (const x of [130, 470]) o.push(standing(rng, 'stall', x + rng.range(-10, 10), 302, 0.75));
    for (const x of spread(rng, 4, 40, 560, 0.25)) o.push(standing(rng, 'person', x, 302, 0.85));
    for (const x of spread(rng, 2, 200, 400, 0.3)) o.push(standing(rng, 'flag', x, 302, 0.8, { color: rng.pick(BRIGHT) }));
    for (const x of spread(rng, 3, 40, 560, 0.2)) o.push(spawn(rng, 'boat', x, rng.range(385, 410), 0.7, { color: rng.pick(BRIGHT), color2: S.cream }));
    for (const x of spread(rng, 3, 60, 540, 0.3)) o.push(spawn(rng, 'duck', x, rng.range(430, 446), 0.95, { color: S.snow, color2: S.leaf }));
    groundRow(rng, o, ['tree', 'tree', 'lamp', 'cart', 'barrel', 'crate', 'dog', 'cat', 'bench', 'person', 'bush'], 496, 20, 580, 0.9);
    return o;
  },
  foreground(ctx) {
    railingFrame(ctx, 502);
  },
  covers: railingCover(502),
};
