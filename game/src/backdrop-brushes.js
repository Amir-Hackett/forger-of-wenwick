import { SCENE } from './board-layout.js';
import { INK } from './wenwick-palette.js';
import { createRandom } from './seeded-random.js';

const W = SCENE.width;
const H = SCENE.height;

export function skyGradient(ctx, stops, to = H) {
  const g = ctx.createLinearGradient(0, 0, 0, to);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, to);
}

export function glow(ctx, x, y, r, rgb, alpha = 0.6) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function cloudBand(ctx, y, rgb, alpha, seed) {
  const rng = createRandom(seed);
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  for (let x = -40; x < W + 40; x += rng.range(70, 110)) {
    ctx.beginPath();
    ctx.ellipse(x, y + rng.range(-6, 6), rng.range(50, 90), rng.range(7, 13), 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function haze(ctx, y, h, rgb, alpha) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, `rgba(${rgb}, 0)`);
  g.addColorStop(0.5, `rgba(${rgb}, ${alpha})`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, W, h);
}

export function ridge(ctx, base, peaks, color, snow = null) {
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, base);
  for (const [x, y] of peaks) ctx.lineTo(x, y);
  ctx.lineTo(W, base);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (!snow) return;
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

export function skyline(ctx, base, color, lit, seed) {
  const rng = createRandom(seed);
  for (let x = -4; x < W; ) {
    const w = rng.range(30, 62);
    const h = rng.range(40, 100);
    ctx.fillStyle = color;
    ctx.fillRect(x, base - h, w, h);
    if (rng.chance(0.5)) {
      ctx.beginPath();
      ctx.moveTo(x - 2, base - h);
      ctx.lineTo(x + w / 2, base - h - 16);
      ctx.lineTo(x + w + 2, base - h);
      ctx.fill();
    }
    if (lit) {
      ctx.fillStyle = lit;
      for (let k = 0; k < 4; k += 1) if (rng.chance(0.6)) ctx.fillRect(x + 5 + rng.range(0, w - 14), base - h + 8 + k * 14, 5, 6);
    }
    x += w + 2;
  }
}

export function ground(ctx, y, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, y, W, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(W, y);
  ctx.stroke();
}

export function waves(ctx, y0, y1, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let y = y0 + 12; y < y1; y += 18) {
    for (let x = ((y / 18) % 2) * 30; x < W; x += 60) {
      ctx.beginPath();
      ctx.arc(x + 15, y, 10, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }
}

export function shimmer(ctx, x, y0, y1, w, rgb) {
  for (let y = y0, i = 0; y < y1; y += 8, i += 1) {
    const span = w * (1 - (y - y0) / (y1 - y0)) * (0.6 + 0.4 * ((i * 7) % 3) / 2);
    ctx.fillStyle = `rgba(${rgb}, ${0.55 - (0.4 * (y - y0)) / (y1 - y0)})`;
    ctx.fillRect(x - span / 2 + ((i * 13) % 9) - 4, y, span, 3);
  }
}

export function cobbles(ctx, y0, color = 'rgba(43, 29, 20, 0.25)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  for (let y = y0; y < H; y += 22) {
    for (let x = ((y / 22) % 2) * 18; x < W; x += 36) ctx.strokeRect(x, y, 36, 22);
  }
}

export function tufts(ctx, y0, y1, n, color, seed) {
  const rng = createRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i += 1) {
    const x = rng.range(0, W);
    const y = rng.range(y0, y1);
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 6);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 1, y - 8);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 5, y - 5);
    ctx.stroke();
  }
}

export function path(ctx, points, width, color) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [c, w] of [[INK, width + 4], [color, width]]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();
  }
}

export function puddles(ctx, list) {
  for (const [x, y, r] of list) {
    ctx.fillStyle = 'rgba(160, 190, 215, 0.75)';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillRect(x - r * 0.5, y - 1, r * 0.4, 2);
  }
}

export function fence(ctx, y) {
  ctx.fillStyle = '#e8d6b0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  for (const ry of [y + 5, y + 14]) {
    ctx.fillRect(0, ry, W, 4);
    ctx.strokeRect(-2, ry, W + 4, 4);
  }
  for (let x = 8; x < W; x += 34) {
    ctx.fillRect(x, y, 5, 24);
    ctx.strokeRect(x, y, 5, 24);
  }
}

export function leafyVine(ctx, x0, x1, top, sag) {
  ctx.strokeStyle = '#3f6b3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0, top);
  ctx.quadraticCurveTo((x0 + x1) / 2, top + sag, x1, top);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  for (let t = 0.05, i = 0; t < 1; t += 0.09, i += 1) {
    const x = x0 + (x1 - x0) * t;
    const y = top + sag * 2 * t * (1 - t);
    ctx.fillStyle = i % 2 ? '#6a994e' : '#88b863';
    ctx.beginPath();
    ctx.ellipse(x, y + 7, 5, 9, t * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}
