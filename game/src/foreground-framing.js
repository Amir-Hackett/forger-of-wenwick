import { SCENE } from './board-layout.js';
import { INK } from './wenwick-palette.js';
import { createRandom } from './seeded-random.js';

const W = SCENE.width;
const H = SCENE.height;

function ink(ctx, width) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function branchFrame(ctx, side, leaves, seed = 5) {
  const rng = createRandom(seed);
  const sx = side === 'left' ? -1 : 1;
  const x0 = side === 'left' ? -10 : W + 10;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#5a3a24';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x0, 6);
  ctx.quadraticCurveTo(x0 - sx * 90, 30, x0 - sx * 175, 24);
  ctx.stroke();
  ink(ctx, 1.5);
  for (let i = 0; i < 16; i += 1) {
    const t = i / 15;
    const x = x0 - sx * (20 + 155 * t) + rng.range(-8, 8);
    const y = 12 + 22 * t + rng.range(-12, 22);
    ctx.fillStyle = leaves[i % leaves.length];
    ctx.beginPath();
    ctx.ellipse(x, y, 11, 6, rng.range(-1, 1), 0, Math.PI * 2);
    ctx.fill();
    ink(ctx, 1.4);
  }
}
export const BRANCH_COVER = { left: [{ x: 0, y: 0, w: 190, h: 64 }], right: [{ x: W - 190, y: 0, w: 190, h: 64 }] };

export function archFrame(ctx, stone) {
  ctx.fillStyle = stone;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, H);
  ctx.lineTo(W - 22, H);
  ctx.lineTo(W - 22, 70);
  ctx.quadraticCurveTo(W / 2, -8, 22, 70);
  ctx.lineTo(22, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ink(ctx, 2.5);
  ctx.strokeStyle = 'rgba(43, 29, 20, 0.35)';
  ctx.lineWidth = 1.5;
  for (let y = 90; y < H; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(22, y);
    ctx.moveTo(W - 22, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
}
export const ARCH_COVER = [{ x: 0, y: 0, w: 24, h: H }, { x: W - 24, y: 0, w: 24, h: H }, { x: 0, y: 0, w: W, h: 34 }];

export function railingFrame(ctx, y) {
  ctx.fillStyle = '#3b3442';
  ctx.fillRect(0, y, W, 5);
  ctx.fillRect(0, H - 6, W, 6);
  for (let x = 10; x < W; x += 24) {
    ctx.fillRect(x, y, 4, H - y);
    ctx.beginPath();
    ctx.arc(x + 2, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-2, y, W + 4, 5);
}
export const railingCover = (y) => [{ x: 0, y, w: W, h: H - y }];

export function awningFrame(ctx, colors) {
  for (let x = 0, i = 0; x < W; x += 30, i += 1) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x, 0, 30, 26);
    ctx.beginPath();
    ctx.arc(x + 15, 26, 15, 0, Math.PI);
    ctx.fill();
    ink(ctx, 1.5);
  }
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.lineTo(W, 26);
  ink(ctx, 1.5);
}
export const AWNING_COVER = [{ x: 0, y: 0, w: W, h: 40 }];
