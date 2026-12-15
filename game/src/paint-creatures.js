// Painters for the creatures of Wenwick: gulls, cats, sheep, fish, ducks and butterflies. Each
// faces right at scale 1, so a mirrored fake turns it to face left.
import { INK, SWATCH } from './wenwick-palette.js';
import { ellipse, inkFill, inkLine, poly } from './ink-brush.js';

function eye(ctx, x, y) {
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x, y, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

export function paintGull(ctx, o) {
  // 34 x 20
  ellipse(ctx, 0, 2, 12, 6);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [-4, 0, -16, -9, 4, -2]);
  inkFill(ctx, o.color2, 'plain', false);
  ellipse(ctx, 11, -2, 5, 5);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [15, -2, 21, 0, 15, 1]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  eye(ctx, 12, -3);
}

export function paintCat(ctx, o) {
  // 40 x 44
  ctx.beginPath();
  ctx.moveTo(-14, 18);
  ctx.quadraticCurveTo(-28, 10, -22, -8);
  inkLine(ctx, 2.4);
  ellipse(ctx, -2, 8, 14, 13);
  inkFill(ctx, o.color, o.pattern);
  ellipse(ctx, 6, -10, 10, 9);
  inkFill(ctx, o.color, 'plain');
  poly(ctx, [-1, -16, 0, -26, 6, -18]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [8, -18, 14, -26, 15, -14]);
  inkFill(ctx, o.color, 'plain', false);
  eye(ctx, 5, -11);
  eye(ctx, 11, -11);
  if (o.variant === 1) {
    poly(ctx, [-4, -2, 14, -2, 12, 2, -2, 2]);
    inkFill(ctx, SWATCH.brick, 'plain', false);
  }
}

export function paintSheep(ctx, o) {
  // 52 x 36
  for (const x of [-12, -4, 8, 14]) {
    ctx.beginPath();
    ctx.moveTo(x, 6);
    ctx.lineTo(x, 18);
    inkLine(ctx, 1.6);
  }
  ctx.beginPath();
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2;
    ctx.arc(Math.cos(a) * 16, Math.sin(a) * 9, 7, a - 1.2, a + 1.2);
  }
  ctx.closePath();
  inkFill(ctx, o.color, 'plain');
  ellipse(ctx, 20, -6, 7, 6);
  inkFill(ctx, SWATCH.slate, 'plain', false);
  eye(ctx, 22, -7);
}

export function paintFish(ctx, o) {
  // 36 x 20
  poly(ctx, [-18, -8, -10, 0, -18, 8]);
  inkFill(ctx, o.color, 'plain', false);
  ellipse(ctx, 2, 0, 13, 7);
  inkFill(ctx, o.color, o.pattern);
  eye(ctx, 9, -1);
}

export function paintDuck(ctx, o) {
  // 34 x 28
  ellipse(ctx, -2, 6, 14, 8);
  inkFill(ctx, o.color, 'plain');
  ellipse(ctx, 9, -6, 6, 6);
  inkFill(ctx, o.color2, 'plain', false);
  poly(ctx, [14, -6, 20, -4, 14, -2]);
  inkFill(ctx, SWATCH.orange, 'plain', false);
  eye(ctx, 10, -7);
}

export function paintButterfly(ctx, o) {
  // 34 x 28
  for (const s of [-1, 1]) {
    ellipse(ctx, s * 9, -5, 9, 8);
    inkFill(ctx, o.color, o.pattern, false);
    ellipse(ctx, s * 7, 7, 6, 5);
    inkFill(ctx, o.color2, 'plain', false);
  }
  ellipse(ctx, 0, 0, 2.5, 10);
  inkFill(ctx, INK, 'plain', false);
}

export function paintOwl(ctx, o) {
  // 30 x 40
  ellipse(ctx, 0, 4, 13, 16);
  inkFill(ctx, o.color, o.pattern);
  poly(ctx, [-12, -8, -8, -20, -3, -10]);
  inkFill(ctx, o.color, 'plain', false);
  poly(ctx, [12, -8, 8, -20, 3, -10]);
  inkFill(ctx, o.color, 'plain', false);
  ellipse(ctx, -5, -4, 5, 5);
  inkFill(ctx, SWATCH.gold, 'plain', false);
  ellipse(ctx, 5, -4, 5, 5);
  inkFill(ctx, SWATCH.gold, 'plain', false);
  if (o.variant === 1) {
    // eyes shut: two ink lids instead of pupils
    for (const x of [-5, 5]) {
      ellipse(ctx, x, -4, 5, 5);
      inkFill(ctx, o.color, 'plain', false);
      ctx.beginPath();
      ctx.moveTo(x - 4, -4);
      ctx.lineTo(x + 4, -4);
      inkLine(ctx, 1.2);
    }
  } else {
    eye(ctx, -5, -4);
    eye(ctx, 5, -4);
  }
}
