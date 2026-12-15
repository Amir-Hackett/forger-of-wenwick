// Painters for Wenwick's trees, plants, weather and sky, each centred on the origin at scale 1.
import { SWATCH } from './wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly, roundRect, tint } from './ink-brush.js';

export function paintTree(ctx, o) {
  // 60 x 80 (-40..40)
  roundRect(ctx, -6, 6, 12, 34, 3);
  inkFill(ctx, SWATCH.bark, 'plain');
  if (o.variant === 1) ellipse(ctx, 0, -10, 24, 30);
  else ellipse(ctx, 0, -8, 30, 27);
  inkFill(ctx, o.color, o.pattern);
  const spots = [[-14, -16], [10, -20], [-4, -2], [16, -2], [-18, 2], [4, -28], [-8, -30]];
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, spots[i][0], spots[i][1], 4.5, 4.5);
    inkFill(ctx, o.color2, 'plain', false);
  }
}

export function paintPine(ctx, o) {
  // 44 x 80
  roundRect(ctx, -4, 28, 8, 12, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  const tiers = o.count;
  const h = 68 / tiers;
  for (let i = 0; i < tiers; i += 1) {
    const top = -40 + i * h * 0.85;
    const half = 10 + (i + 1) * (12 / tiers) * 1.2;
    poly(ctx, [0, top, half, top + h + 6, -half, top + h + 6]);
    inkFill(ctx, o.color, 'plain');
  }
  if (o.variant === 1) {
    poly(ctx, [0, -46, 4, -38, -4, -38]);
    inkFill(ctx, SWATCH.gold, 'plain', false);
  }
}

export function paintBush(ctx, o) {
  // 60 x 30 (-15..15)
  ellipse(ctx, 0, 4, 30, 12);
  inkFill(ctx, o.color2);
  for (let i = 0; i < o.count; i += 1) {
    const x = -22 + (44 / Math.max(1, o.count - 1)) * i;
    ellipse(ctx, x, -4 - (i % 2) * 4, 5, 5);
    inkFill(ctx, o.color, 'plain', false);
  }
}

export function paintCloud(ctx, o) {
  // 90 x 40
  ctx.beginPath();
  ctx.arc(-24, 6, 14, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(-6, -6, 18, Math.PI, Math.PI * 1.85);
  ctx.arc(20, -2, 15, Math.PI * 1.2, Math.PI * 0.2);
  ctx.lineTo(-24, 20);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain', false);
}

export function paintMoon(ctx, o) {
  // 50 x 50
  ctx.beginPath();
  ctx.arc(0, 0, 24, Math.PI * 0.3, Math.PI * 1.7);
  ctx.arc(10, 0, 18, Math.PI * 1.55, Math.PI * 0.45, true);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain', false);
}

export function paintSun(ctx, o) {
  // 60 x 60
  for (let i = 0; i < o.count; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / o.count);
    poly(ctx, [-4, -20, 0, -30, 4, -20]);
    inkFill(ctx, o.color, 'plain', false);
    ctx.restore();
  }
  ellipse(ctx, 0, 0, 18, 18);
  inkFill(ctx, o.color);
}

export function paintStar(ctx, o) {
  ctx.fillStyle = o.color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 ? 2.5 : 7;
    const a = (i * Math.PI) / 4;
    ctx.lineTo(Math.sin(a) * r, -Math.cos(a) * r);
  }
  ctx.closePath();
  ctx.fill();
}

export function paintFlowerPot(ctx, o) {
  // 40 x 56 (-28..28)
  for (let i = 0; i < o.count; i += 1) {
    const x = -14 + (28 / Math.max(1, o.count - 1)) * i;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(x * 0.5, -8, x, -18 + (i % 2) * 6);
    inkLine(ctx, 0.8);
    ellipse(ctx, x, -18 + (i % 2) * 6, 6, 6);
    inkFill(ctx, o.color2, 'plain', false);
  }
  poly(ctx, [-16, 4, 16, 4, 12, 28, -12, 28]);
  inkFill(ctx, o.color, o.pattern);
}

export function paintMushroom(ctx, o) {
  // 36 x 34
  roundRect(ctx, -6, 0, 12, 17, 4);
  inkFill(ctx, SWATCH.cream, 'plain');
  ctx.beginPath();
  ctx.arc(0, 2, 18, Math.PI, 0);
  ctx.closePath();
  inkFill(ctx, o.color);
  const spots = [[-9, -6], [6, -10], [0, -2], [11, -2], [-12, -1]];
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, spots[i][0], spots[i][1], 2.8, 2.8);
    inkFill(ctx, SWATCH.snow, 'plain', false);
  }
}

export function paintHill(ctx, o) {
  ctx.beginPath();
  ctx.ellipse(0, 40, 160, 80, 0, Math.PI, 0);
  ctx.closePath();
  inkFill(ctx, o.color, 'plain', false);
}

export function paintReeds(ctx, o) {
  // 40 x 40
  for (let i = 0; i < o.count; i += 1) {
    const x = -14 + i * 7;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.quadraticCurveTo(x + 4, 0, x + 2, -16 + (i % 2) * 5);
    inkLine(ctx, 0.9);
    roundRect(ctx, x, -18 + (i % 2) * 5, 5, 11, 2);
    inkFill(ctx, tint(SWATCH.bark, -0.1), 'plain', false);
  }
}
