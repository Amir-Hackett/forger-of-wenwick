// The house drawing style: every shape is a flat fill, a soft shade on its lower right, an
// optional pattern, and one brown ink outline of the same weight at any object size.
import { INK } from './wenwick-palette.js';

let inkWidth = 2.2;

/** Set the outline weight for the next shapes (the painter divides by the object's scale). */
export function setInkWidth(width) {
  inkWidth = width;
}

/** Fill the current path with a colour, shade it, lay a pattern over it, then ink its outline. */
export function inkFill(ctx, color, pattern = 'plain', shade = true) {
  ctx.fillStyle = color;
  ctx.fill();
  if (shade || pattern !== 'plain') {
    ctx.save();
    ctx.clip();
    if (pattern !== 'plain') drawPattern(ctx, pattern, isLight(color));
    if (shade) {
      // fillRect never touches the current path, so the outline below still follows the shape.
      ctx.fillStyle = 'rgba(43, 29, 20, 0.16)';
      ctx.translate(3, 3);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(0, -500, 500, 1000);
    }
    ctx.restore();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkWidth;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

/** Ink a line only. */
export function inkLine(ctx, width = 1) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkWidth * width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** True for pale fills, which take a dark pattern instead of a light one so it always shows. */
function isLight(color) {
  if (!color.startsWith('#')) return false;
  const n = Number.parseInt(color.slice(1), 16);
  return 0.3 * ((n >> 16) & 255) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255) > 170;
}

function drawPattern(ctx, pattern, onLight) {
  ctx.fillStyle = onLight ? 'rgba(125, 78, 122, 0.6)' : 'rgba(255, 246, 225, 0.55)';
  if (pattern === 'stripes') {
    for (let x = -120; x < 120; x += 12) ctx.fillRect(x, -200, 6, 400);
  } else if (pattern === 'dots') {
    for (let y = -121; y < 120; y += 11) {
      for (let x = -121; x < 120; x += 11) ctx.fillRect(x + ((y + 121) % 22 ? 5 : 0), y, 5, 5);
    }
  } else if (pattern === 'checks') {
    for (let y = -120; y < 120; y += 10) {
      for (let x = -120; x < 120; x += 10) if (((x + y) / 10) % 2 === 0) ctx.fillRect(x, y, 10, 10);
    }
  } else if (pattern === 'bands') {
    for (let y = -120; y < 120; y += 14) ctx.fillRect(-200, y, 400, 6);
  }
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

export function poly(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
}

/** A lighter or darker version of a hex colour (amount -1..1). */
export function tint(hex, amount) {
  const n = Number.parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(amount >= 0 ? c + (255 - c) * amount : c * (1 + amount));
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `rgb(${r}, ${g}, ${b})`;
}
