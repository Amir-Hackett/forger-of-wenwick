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

function ridge(ctx, base, peaks, color, snow = null) {
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, base);
  for (const [x, y] of peaks) ctx.lineTo(x, y);
  ctx.lineTo(SCENE.width, base);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (snow) {
    ctx.fillStyle = snow;
    for (const [x, y] of peaks) {
      ctx.beginPath();
      ctx.moveTo(x - 16, y + 14);
      ctx.lineTo(x, y);
      ctx.lineTo(x + 16, y + 14);
      ctx.lineTo(x + 5, y + 10);
      ctx.lineTo(x - 4, y + 16);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function leafyVine(ctx, x0, x1, sag) {
  ctx.strokeStyle = '#3f6b3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0, 62);
  ctx.quadraticCurveTo((x0 + x1) / 2, 62 + sag, x1, 62);
  ctx.stroke();
  for (let t = 0.05; t < 1; t += 0.09) {
    const x = x0 + (x1 - x0) * t;
    const y = 62 + sag * 2 * t * (1 - t);
    ctx.fillStyle = t * 100 % 2 < 1 ? '#6a994e' : '#88b863';
    ctx.beginPath();
    ctx.ellipse(x, y + 7, 5, 9, t * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function fence(ctx, y) {
  ctx.fillStyle = '#e8d6b0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  for (const ry of [y + 5, y + 14]) {
    ctx.fillRect(0, ry, SCENE.width, 4);
    ctx.strokeRect(-2, ry, SCENE.width + 4, 4);
  }
  for (let x = 8; x < SCENE.width; x += 34) {
    ctx.fillRect(x, y, 5, 24);
    ctx.strokeRect(x, y, 5, 24);
  }
}

export const BACKDROPS = {
  harbour(ctx) {
    sky(ctx, '#f2b36b', '#b4657a', 300);
    ridge(ctx, 300, [[0, 250], [90, 226], [200, 244], [330, 214], [450, 240], [600, 222]], '#9b6276');
    band(ctx, 300, 220, '#2f5f7a');
    waves(ctx, 300, 470, 'rgba(255, 238, 210, 0.35)');
    ctx.fillStyle = 'rgba(255, 214, 120, 0.55)';
    for (let i = 0; i < 6; i += 1) ctx.fillRect(250 + (i % 2) * 20 + i * 4, 308 + i * 9, 120 - i * 14, 3);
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
    fence(ctx, 306);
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
    ctx.fillStyle = '#2b3566';
    for (let x = 0, i = 0; x < SCENE.width; i += 1) {
      const w = 34 + ((i * 37) % 30);
      const h = 60 + ((i * 53) % 70);
      ctx.fillRect(x, 430 - h, w, h);
      ctx.fillStyle = 'rgba(255, 216, 107, 0.7)';
      for (let k = 0; k < 3; k += 1) ctx.fillRect(x + 6 + ((k * 13 + i * 7) % (w - 12)), 430 - h + 10 + k * 16, 5, 6);
      ctx.fillStyle = '#2b3566';
      x += w + 2;
    }
    ctx.fillStyle = '#26315c';
    ctx.fillRect(0, 430, SCENE.width, 90);
    band(ctx, 470, 50, '#4a3a4f');
  },
  frost(ctx) {
    sky(ctx, '#bcd8ec', '#f6f1e7', 230);
    ridge(ctx, 230, [[0, 170], [110, 120], [210, 168], [320, 110], [430, 160], [520, 126], [600, 150]], '#7f9cc0', '#f6f1e7');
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
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#2b1d14';
    leafyVine(ctx, -10, 230, 50);
    leafyVine(ctx, 380, 610, 40);
    for (const y of [200, 340]) band(ctx, y, 12, SWATCH.bark);
    band(ctx, 470, 50, '#7a5a44');
  },
};
