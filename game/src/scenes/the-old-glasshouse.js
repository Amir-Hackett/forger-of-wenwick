import { SWATCH as S } from '../wenwick-palette.js';
import { spawn, spread } from '../scene-object-spawner.js';
import { colorsFor, groundRow, skyRow, standing } from '../scene-layout-helpers.js';
import { ground, leafyVine, skyGradient, tufts } from '../backdrop-brushes.js';

export const OLD_GLASSHOUSE = {
  key: 'glasshouse',
  name: 'The Old Glasshouse',
  light: 'day',
  backdrop(ctx) {
    skyGradient(ctx, ['#e4f4ec', '#bfe0cf', '#a9d1bf']);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let x = 0; x < 600; x += 150) ctx.fillRect(x + 20, 0, 40, 520);
    ctx.strokeStyle = 'rgba(43, 29, 20, 0.45)';
    ctx.lineWidth = 3;
    for (let x = 0; x <= 600; x += 75) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 520);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, 60);
    ctx.lineTo(600, 60);
    ctx.stroke();
    leafyVine(ctx, -10, 230, 62, 50);
    leafyVine(ctx, 380, 610, 62, 40);
    for (const y of [200, 340]) ground(ctx, y, 12, S.bark);
    ground(ctx, 470, 50, '#7a5a44');
    tufts(ctx, 478, 516, 30, 'rgba(106, 153, 78, 0.8)', 3);
  },
  build(rng) {
    const o = [];
    for (const x of spread(rng, 4, 40, 560, 0.25)) o.push(spawn(rng, 'lantern', x, 92, 1, { color: rng.pick([S.brick, S.gold, S.plum, S.teal]) }));
    skyRow(rng, o, 'butterfly', 3, 120, 150, (r) => ({ color: r.pick([S.orange, S.plum, S.blue]), color2: S.gold }));
    const top = rng.shuffle(['pot', 'pot', 'pot', 'pot', 'jar', 'jar', 'pot', 'owl']);
    spread(rng, 8, 10, 590, 0.15).forEach((x, i) => o.push(standing(rng, top[i], x, 200, 0.95)));
    skyRow(rng, o, 'butterfly', 2, 262, 290, (r) => ({ color: r.pick([S.orange, S.rose, S.blue]), color2: S.cream }));
    const mid = rng.shuffle(['jar', 'jar', 'jar', 'jar', 'pot', 'pot', 'mushroom', 'can']);
    spread(rng, 8, 10, 590, 0.15).forEach((x, i) => o.push(standing(rng, mid[i], x, 340, 0.95, colorsFor(rng, mid[i]))));
    groundRow(rng, o, ['pot', 'pot', 'can', 'cat', 'crate', 'mushroom', 'person', 'barrel'], 494, 20, 580, 1.1);
    return o;
  },
  covers: [],
};
