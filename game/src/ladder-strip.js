import { INK, UI, font } from './wenwick-palette.js';
import { LADDER } from './sets-raise-the-difficulty.js';

const MODE_MARK = { classic: '', mirror: 'M', lantern: 'L' };
const PER_ROW = 12;

export function drawLadderStrip(ctx, state, x, y) {
  ctx.font = font(13, 900);
  ctx.fillStyle = UI.gilt;
  ctx.textAlign = 'left';
  ctx.fillText(`SETS THAT RAISE THE DIFFICULTY · ${LADDER.length} SETS`, x, y - 8);
  LADDER.forEach((rung, i) => {
    const tx = x + (i % PER_ROW) * 41;
    const ty = y + Math.floor(i / PER_ROW) * 19;
    const stars = state.starsBySet[i];
    const current = i === state.setIndex;
    ctx.fillStyle = ['#2a1d15', '#6b4a1e', '#9a6c22', '#d9a441'][stars];
    ctx.beginPath();
    ctx.roundRect(tx, ty, 37, 16, 4);
    ctx.fill();
    ctx.strokeStyle = current ? UI.found : INK;
    ctx.lineWidth = current ? 3 : 1.5;
    ctx.stroke();
    ctx.font = font(10, 900);
    ctx.textAlign = 'center';
    ctx.fillStyle = current ? UI.found : stars > 0 ? '#1c130e' : UI.muted;
    ctx.fillText(`${rung.number}${MODE_MARK[rung.mode]}`, tx + 18.5, ty + 12);
  });
}
