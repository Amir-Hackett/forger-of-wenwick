// Painters for the made things of Wenwick: boats, balloons, lamps, barrels, crates, bunting,
// kites, carts, snowmen, sleds, jars, beehives, signposts and washing lines.
import { SWATCH } from './wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly, roundRect, tint } from './ink-brush.js';

export function paintBoat(ctx, o) {
  // 90 x 90 (-45..45)
  ctx.beginPath();
  ctx.moveTo(-6, 22);
  ctx.lineTo(-6, -42);
  inkLine(ctx, 1.4);
  poly(ctx, [-2, -40, -2, 18, 34, 18]);
  inkFill(ctx, o.color2, o.pattern);
  poly(ctx, [-6, -42, -6, -32, -20, -37]);
  inkFill(ctx, SWATCH.brick, 'plain', false);
  poly(ctx, [-44, 22, 44, 22, 32, 42, -32, 42]);
  inkFill(ctx, o.color);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -20 + i * 13, 31, 3.5, 3.5);
    inkFill(ctx, SWATCH.cream, 'plain', false);
  }
}

export function paintBalloon(ctx, o) {
  // 36 x 60 (-30..30)
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(6, 16, -2, 30);
  inkLine(ctx, 0.8);
  ellipse(ctx, 0, -12, 17, 20);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [-3, 7, 3, 7, 0, 11]);
  inkFill(ctx, o.color, 'plain', false);
}

export function paintLamp(ctx, o) {
  // 24 x 96 (-48..48)
  if (o.variant === 1) {
    const glow = ctx.createRadialGradient(0, -32, 2, 0, -32, 30);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-30, -62, 60, 60);
  }
  roundRect(ctx, -3, -22, 6, 70, 2);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [-10, -24, 10, -24, 7, -42, -7, -42]);
  inkFill(ctx, o.variant === 1 ? '#ffe27a' : '#5f6f86', 'plain', false);
  poly(ctx, [-11, -42, 0, -50, 11, -42]);
  inkFill(ctx, o.color, 'plain', false);
}

export function paintBarrel(ctx, o) {
  // 32 x 38
  ellipse(ctx, 0, 0, 15, 18);
  inkFill(ctx, o.color, 'plain');
  for (let i = 0; i < o.count; i += 1) {
    const y = -12 + (24 / Math.max(1, o.count - 1)) * i;
    ctx.beginPath();
    ctx.moveTo(-14, y);
    ctx.lineTo(14, y);
    inkLine(ctx, 1.2);
  }
}

export function paintCrate(ctx, o) {
  // 38 x 34
  roundRect(ctx, -18, -16, 36, 32, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(-18, -16);
  ctx.lineTo(18, 16);
  if (o.variant === 1) {
    ctx.moveTo(18, -16);
    ctx.lineTo(-18, 16);
  }
  inkLine(ctx, 0.9);
}

export function paintBunting(ctx, o) {
  // 170 x 34
  ctx.beginPath();
  ctx.moveTo(-85, -14);
  ctx.quadraticCurveTo(0, 2, 85, -14);
  inkLine(ctx, 0.8);
  const n = o.count;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) / n;
    const x = -85 + 170 * t;
    const y = -14 + 16 * 4 * t * (1 - t) * 0.5;
    poly(ctx, [x - 7, y, x + 7, y, x, y + 16]);
    inkFill(ctx, i % 2 ? o.color2 : o.color, 'plain', false);
  }
}

export function paintKite(ctx, o) {
  // 44 x 76 (-38..38)
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(14, 16, -12, 26, 6, 38);
  inkLine(ctx, 0.8);
  for (let i = 0; i < 3; i += 1) {
    poly(ctx, [2 + i * 1.5, 14 + i * 8, 8 + i * 1.5, 12 + i * 8, 6 + i * 1.5, 18 + i * 8]);
    inkFill(ctx, o.color2, 'plain', false);
  }
  poly(ctx, [0, -38, 18, -16, 0, 4, -14, -16]);
  inkFill(ctx, o.color, o.pattern);
}

export function paintCart(ctx, o) {
  // 76 x 50
  roundRect(ctx, -34, -14, 60, 22, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(26, 2);
  ctx.lineTo(40, 8);
  inkLine(ctx, 1.4);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -24 + i * 11, -18, 6, 6);
    inkFill(ctx, i % 2 ? SWATCH.gold : o.color2, 'plain', false);
  }
  for (const x of [-20, 14]) {
    ellipse(ctx, x, 14, 10, 10);
    inkFill(ctx, SWATCH.bark, 'plain', false);
    ellipse(ctx, x, 14, 3, 3);
    inkFill(ctx, SWATCH.cream, 'plain', false);
  }
}

export function paintSnowman(ctx, o) {
  // 42 x 70 (-35..35)
  ellipse(ctx, 0, 18, 19, 17);
  inkFill(ctx, SWATCH.snow, 'plain');
  ellipse(ctx, 0, -10, 14, 13);
  inkFill(ctx, SWATCH.snow, 'plain');
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, 0, 8 + i * 8, 2.2, 2.2);
    inkFill(ctx, '#2f3d55', 'plain', false);
  }
  poly(ctx, [-12, -2, 12, -2, 12, 3, -12, 3]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [0, -10, 10, -8, 0, -6]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  if (o.variant === 1) {
    roundRect(ctx, -10, -32, 20, 12, 1);
    inkFill(ctx, '#2f3d55', 'plain', false);
    roundRect(ctx, -14, -22, 28, 4, 1);
    inkFill(ctx, '#2f3d55', 'plain', false);
  } else {
    ctx.beginPath();
    ctx.arc(0, -20, 11, Math.PI, 0);
    ctx.closePath();
    inkFill(ctx, o.color2, 'stripes', false);
  }
}

export function paintSled(ctx, o) {
  // 56 x 26
  roundRect(ctx, -24, -8, 46, 9, 2);
  inkFill(ctx, o.color, o.pattern);
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.lineTo(20, 8);
  ctx.quadraticCurveTo(30, 8, 28, -4);
  inkLine(ctx, 1.6);
  for (const x of [-16, 10]) {
    ctx.beginPath();
    ctx.moveTo(x, 1);
    ctx.lineTo(x, 8);
    inkLine(ctx, 1.2);
  }
}

export function paintLantern(ctx, o) {
  // 24 x 38
  ctx.beginPath();
  ctx.moveTo(0, -19);
  ctx.lineTo(0, -12);
  inkLine(ctx, 0.8);
  ellipse(ctx, 0, 2, 11, 14);
  inkFill(ctx, o.color, o.pattern);
  roundRect(ctx, -6, -14, 12, 4, 1);
  inkFill(ctx, SWATCH.gold, 'plain', false);
  roundRect(ctx, -6, 15, 12, 4, 1);
  inkFill(ctx, SWATCH.gold, 'plain', false);
}

export function paintJar(ctx, o) {
  // 32 x 44
  roundRect(ctx, -14, -12, 28, 34, 6);
  inkFill(ctx, tint(o.color, 0.35), 'plain');
  roundRect(ctx, -12, 0, 24, 20, 5);
  inkFill(ctx, o.color, o.pattern, false);
  roundRect(ctx, -11, -20, 22, 8, 2);
  inkFill(ctx, o.color2, 'plain', false);
  for (let i = 0; i < o.count; i += 1) {
    ellipse(ctx, -7 + i * 7, -5, 2.4, 2.4);
    inkFill(ctx, SWATCH.snow, 'plain', false);
  }
}

export function paintBeehive(ctx, o) {
  // 40 x 44
  roundRect(ctx, -18, 14, 36, 8, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  ctx.beginPath();
  ctx.moveTo(-17, 14);
  ctx.bezierCurveTo(-20, -26, 20, -26, 17, 14);
  ctx.closePath();
  inkFill(ctx, o.color);
  for (let i = 1; i <= o.count; i += 1) {
    const y = 14 - i * (30 / (o.count + 1));
    ctx.beginPath();
    ctx.moveTo(-17, y);
    ctx.lineTo(17, y);
    inkLine(ctx, 0.9);
  }
  ellipse(ctx, 0, 8, 4, 4);
  inkFill(ctx, '#2f3d55', 'plain', false);
}

export function paintSignpost(ctx, o) {
  // 50 x 64
  roundRect(ctx, -3, -20, 6, 52, 1);
  inkFill(ctx, SWATCH.bark, 'plain', false);
  poly(ctx, [-18, -28, 14, -28, 22, -21, 14, -14, -18, -14]);
  inkFill(ctx, o.color, o.pattern);
  if (o.count > 1) {
    poly(ctx, [18, -8, -14, -8, -22, -1, -14, 6, 18, 6]);
    inkFill(ctx, o.color2, 'plain');
  }
}

export function paintWashingLine(ctx, o) {
  // 150 x 46
  ctx.beginPath();
  ctx.moveTo(-75, -18);
  ctx.quadraticCurveTo(0, -6, 75, -18);
  inkLine(ctx, 0.8);
  const n = o.count;
  for (let i = 0; i < n; i += 1) {
    const x = -60 + (120 / Math.max(1, n - 1)) * i;
    const color = [o.color, o.color2, SWATCH.snow, SWATCH.gold][i % 4];
    if (i % 2) poly(ctx, [x - 10, -13, x + 10, -13, x + 8, 14, -2 + x, 14, x - 8, 14]);
    else poly(ctx, [x - 12, -13, x + 12, -13, x + 9, -4, x + 8, 12, x - 8, 12, x - 9, -4]);
    inkFill(ctx, color, i === 0 ? o.pattern : 'plain');
  }
}

export function paintFlag(ctx, o) {
  // 40 x 84 (-42..42)
  roundRect(ctx, -16, -40, 3, 82, 1);
  inkFill(ctx, SWATCH.slate, 'plain', false);
  poly(ctx, [-13, -38, 20, -30, -13, -18]);
  inkFill(ctx, o.color, o.pattern);
}

export function paintWateringCan(ctx, o) {
  // 50 x 36
  roundRect(ctx, -14, -10, 26, 26, 3);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [12, 6, 26, -12, 28, -9, 14, 12]);
  inkFill(ctx, o.color, 'plain', false);
  ctx.beginPath();
  ctx.arc(-14, 2, 8, Math.PI * 0.5, Math.PI * 1.5);
  inkLine(ctx, 1.3);
}
