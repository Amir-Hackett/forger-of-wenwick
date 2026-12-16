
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
