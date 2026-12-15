// Painters for Wenwick's buildings. Each draws one object centred on the origin at scale 1;
// properties a fake can change (colour, window count, roof pattern, clock time, door) are read
// from the object, never invented here.
import { SWATCH } from './wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly, roundRect, tint } from './ink-brush.js';

export function paintHouse(ctx, o) {
  // body -10..40, roof -40..-10, width 70
  poly(ctx, [-26, -34, -26, -48, -16, -48, -16, -28]);
  inkFill(ctx, SWATCH.brick);
  roundRect(ctx, -32, -10, 64, 50, 2);
  inkFill(ctx, o.color);
  poly(ctx, [-38, -8, 0, -40, 38, -8]);
  inkFill(ctx, o.color2, o.pattern);
  const n = o.count;
  const gap = 52 / n;
  for (let i = 0; i < n; i += 1) {
    const x = -26 + gap * i + (gap - 10) / 2;
    roundRect(ctx, x, -2, 10, 13, 1);
    inkFill(ctx, o.lit ? '#ffd86b' : '#2f3d55', 'plain', false);
  }
  if (o.variant === 1) {
    ctx.beginPath();
    ctx.moveTo(-7, 40);
    ctx.lineTo(-7, 24);
    ctx.arc(0, 24, 7, Math.PI, 0);
    ctx.lineTo(7, 40);
    ctx.closePath();
  } else {
    roundRect(ctx, -7, 20, 14, 20, 1);
  }
  inkFill(ctx, SWATCH.bark, 'plain', false);
}

export function paintClockTower(ctx, o) {
  // 60 x 150: -75..75
  roundRect(ctx, -24, -40, 48, 115, 2);
  inkFill(ctx, o.color, 'plain');
  poly(ctx, [-30, -40, 0, -75, 30, -40]);
  inkFill(ctx, o.color2, o.pattern);
  ellipse(ctx, 0, -14, 17, 17);
  inkFill(ctx, SWATCH.snow, 'plain', false);
  const hour = ((o.clock.h % 12) + o.clock.m / 60) * (Math.PI / 6);
  const minute = o.clock.m * (Math.PI / 30);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(Math.sin(hour) * 9, -14 - Math.cos(hour) * 9);
  inkLine(ctx, 1.4);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(Math.sin(minute) * 14, -14 - Math.cos(minute) * 14);
  inkLine(ctx, 1);
  for (let i = 0; i < o.count; i += 1) {
    roundRect(ctx, -6, 12 + i * 20, 12, 14, 6);
    inkFill(ctx, '#2f3d55', 'plain', false);
  }
}

export function paintLighthouse(ctx, o) {
  // 50 x 150
  poly(ctx, [-20, 75, -13, -40, 13, -40, 20, 75]);
  inkFill(ctx, SWATCH.snow, 'plain');
  ctx.save();
  poly(ctx, [-20, 75, -13, -40, 13, -40, 20, 75]);
  ctx.clip();
  const bands = o.count;
  const step = 115 / (bands * 2);
  for (let i = 0; i < bands; i += 1) {
    ctx.fillStyle = o.color;
    ctx.fillRect(-30, -40 + step * (i * 2 + 1), 60, step);
  }
  ctx.restore();
  poly(ctx, [-20, 75, -13, -40, 13, -40, 20, 75]);
  inkLine(ctx);
  roundRect(ctx, -12, -60, 24, 20, 2);
  inkFill(ctx, o.variant === 1 ? '#ffe27a' : '#5f6f86', 'plain', false);
  poly(ctx, [-16, -60, 0, -75, 16, -60]);
  inkFill(ctx, o.color2);
}

export function paintWindmill(ctx, o) {
  // 70 x 130 (-65..65)
  poly(ctx, [-22, 65, -14, -20, 14, -20, 22, 65]);
  inkFill(ctx, o.color);
  poly(ctx, [-18, -18, 0, -38, 18, -18]);
  inkFill(ctx, o.color2);
  roundRect(ctx, -6, 45, 12, 20, 2);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  const blades = o.count;
  for (let i = 0; i < blades; i += 1) {
    ctx.save();
    ctx.translate(0, -30);
    ctx.rotate(o.blade + (i * Math.PI * 2) / blades);
    roundRect(ctx, -5, -36, 10, 34, 2);
    inkFill(ctx, SWATCH.cream, o.pattern, false);
    ctx.restore();
  }
  ellipse(ctx, 0, -30, 4, 4);
  inkFill(ctx, SWATCH.bark, 'plain', false);
}

export function paintStall(ctx, o) {
  // 100 x 90 (-45..45)
  roundRect(ctx, -44, -8, 6, 53, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, 38, -8, 6, 53, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  roundRect(ctx, -48, 15, 96, 30, 3);
  inkFill(ctx, tint(SWATCH.bark, 0.25));
  poly(ctx, [-50, -10, -40, -45, 40, -45, 50, -10]);
  inkFill(ctx, o.color, o.pattern);
  for (let i = 0; i < 5; i += 1) {
    ellipse(ctx, -40 + i * 20 + 10, -8, 10, 6);
    inkFill(ctx, o.color, 'plain', false);
  }
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -36 + i * 13, 10, 6, 6);
    inkFill(ctx, i % 2 ? SWATCH.gold : o.color2, 'plain', false);
  }
}

export function paintHut(ctx, o) {
  // 56 x 50 (-25..25)
  roundRect(ctx, -24, -5, 48, 30, 2);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [-28, -3, 0, -25, 28, -3]);
  inkFill(ctx, SWATCH.snow);
  roundRect(ctx, o.variant === 1 ? 6 : -16, 3, 10, 10, 1);
  inkFill(ctx, '#ffd86b', 'plain', false);
  roundRect(ctx, -4, 8, 9, 17, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
}
