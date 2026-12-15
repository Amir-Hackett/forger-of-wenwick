// The fixed ground of each painting: skies, water, cobbles, hills, ice and glass, drawn under
// the objects. Backdrops are identical on both panels; only objects carry fakes.
import { SCENE } from './board-layout.js';
import { INK, SWATCH } from './wenwick-palette.js';
import { tint } from './ink-brush.js';

function sky(ctx, top, bottom, to = SCENE.height) {
  const g = ctx.createLinearGradient(0, 0, 0, to);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, to);
}

function band(ctx, y, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, y, SCENE.width, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(SCENE.width, y);
  ctx.stroke();
}

function waves(ctx, y0, y1, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let y = y0 + 12; y < y1; y += 18) {
    for (let x = ((y / 18) % 2) * 30; x < SCENE.width; x += 60) {
      ctx.beginPath();
      ctx.arc(x + 15, y, 10, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }
}

export const BACKDROPS = {
  harbour(ctx) {
    sky(ctx, '#f2b36b', '#b4657a', 300);
    band(ctx, 300, 220, '#2f5f7a');
    waves(ctx, 300, 470, 'rgba(255, 238, 210, 0.35)');
    ctx.fillStyle = tint(SWATCH.bark, -0.2);
    ctx.fillRect(0, 440, SCENE.width, 18);
    band(ctx, 440, 18, tint(SWATCH.bark, 0.05));
    for (let x = 20; x < SCENE.width; x += 60) {
      ctx.fillStyle = tint(SWATCH.bark, -0.3);
      ctx.fillRect(x, 458, 8, 62);
    }
  },
  market(ctx) {
    sky(ctx, '#bfe0ec', '#f4e6c8', 260);
    band(ctx, 260, 260, '#c9a97f');
    ctx.strokeStyle = 'rgba(43, 29, 20, 0.25)';
    ctx.lineWidth = 1.5;
    for (let y = 280; y < SCENE.height; y += 22) {
      for (let x = ((y / 22) % 2) * 18; x < SCENE.width; x += 36) ctx.strokeRect(x, y, 36, 22);
    }
  },
  orchard(ctx) {
    sky(ctx, '#8fcbe6', '#e7f2d8', 300);
    ctx.fillStyle = '#88b863';
    ctx.beginPath();
    ctx.ellipse(160, 330, 330, 120, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#6a994e';
    ctx.beginPath();
    ctx.ellipse(470, 350, 300, 110, 0, Math.PI, 0);
    ctx.fill();
    band(ctx, 330, 190, '#7fae58');
    ctx.strokeStyle = 'rgba(43, 29, 20, 0.2)';
    for (let y = 350; y < SCENE.height; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(200, y - 12, 400, y + 12, SCENE.width, y);
      ctx.stroke();
    }
  },
  rooftops(ctx) {
    sky(ctx, '#18234a', '#3f4f86', SCENE.height);
    ctx.fillStyle = '#26315c';
    ctx.fillRect(0, 430, SCENE.width, 90);
    band(ctx, 470, 50, '#4a3a4f');
  },
  frost(ctx) {
    sky(ctx, '#cfe3f0', '#f6f1e7', 230);
    band(ctx, 230, 290, '#e6f0f5');
    ctx.fillStyle = '#b8d6e6';
    ctx.beginPath();
    ctx.ellipse(300, 400, 270, 90, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i += 1) {
      ctx.beginPath();
      ctx.arc(140 + i * 40, 380 + (i % 3) * 22, 26, 0.2, 1.4);
      ctx.stroke();
    }
  },
  glasshouse(ctx) {
    sky(ctx, '#d8efe4', '#a9d1bf', SCENE.height);
    ctx.strokeStyle = 'rgba(43, 29, 20, 0.45)';
    ctx.lineWidth = 3;
    for (let x = 0; x <= SCENE.width; x += 75) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, SCENE.height);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, 60);
    ctx.lineTo(SCENE.width, 60);
    ctx.stroke();
    for (const y of [200, 340]) band(ctx, y, 12, SWATCH.bark);
    band(ctx, 470, 50, '#7a5a44');
  },
};
