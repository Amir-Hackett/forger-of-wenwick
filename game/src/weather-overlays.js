import { SCENE } from './board-layout.js';
import { createRandom } from './seeded-random.js';

const W = SCENE.width;
const H = SCENE.height;

export function rain(ctx) {
  const rng = createRandom(77);
  ctx.strokeStyle = 'rgba(225, 235, 250, 0.45)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 150; i += 1) {
    const x = rng.range(0, W);
    const y = rng.range(0, H);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 14);
    ctx.stroke();
  }
}

export function snowfall(ctx) {
  const rng = createRandom(91);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (let i = 0; i < 110; i += 1) {
    ctx.beginPath();
    ctx.arc(rng.range(0, W), rng.range(0, H), rng.range(1, 2.6), 0, Math.PI * 2);
    ctx.fill();
  }
}

export function fallingLeaves(ctx) {
  const rng = createRandom(33);
  for (let i = 0; i < 40; i += 1) {
    ctx.fillStyle = rng.pick(['#e07a3f', '#c8553d', '#e9b44c']);
    ctx.beginPath();
    ctx.ellipse(rng.range(0, W), rng.range(0, H * 0.8), 4, 2, rng.range(0, 3), 0, Math.PI * 2);
    ctx.fill();
  }
}

export function fireflies(ctx) {
  const rng = createRandom(12);
  for (let i = 0; i < 30; i += 1) {
    const x = rng.range(0, W);
    const y = rng.range(H * 0.3, H * 0.9);
    const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
    g.addColorStop(0, 'rgba(255, 240, 150, 0.9)');
    g.addColorStop(1, 'rgba(255, 240, 150, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 7, y - 7, 14, 14);
  }
}
