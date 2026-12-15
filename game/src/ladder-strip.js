// The ladder of sets as a strip of eighteen tiles: stars earned on the ones behind, the current
// set outlined, the ones ahead marked with their mode.
import { INK, UI, font } from './wenwick-palette.js';
import { LADDER } from './sets-raise-the-difficulty.js';

const MODE_MARK = { classic: '', mirror: 'M', lantern: 'L' };

export function drawLadderStrip(ctx, state, x, y) {
  ctx.font = font(13, 900);
  ctx.fillStyle = UI.gilt;
  ctx.textAlign = 'left';
  ctx.fillText('SETS THAT RAISE THE DIFFICULTY · SKETCH → STUDY → MASTERWORK', x, y - 8);
  LADDER.forEach((rung, i) => {
    const tx = x + i * 27.5;
    const current = i === state.setIndex;
    const stars = state.starsBySet[i];
    ctx.fillStyle = stars > 0 ? '#5a4220' : i > state.setIndex ? '#2a1d15' : '#3a2b20';
    ctx.beginPath();
    ctx.roundRect(tx, y, 24, 46, 5);
    ctx.fill();
    ctx.strokeStyle = current ? UI.found : INK;
    ctx.lineWidth = current ? 3 : 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = font(12, 900);
    ctx.fillStyle = current ? UI.found : UI.text;
    ctx.fillText(String(rung.number), tx + 12, y + 16);
    for (let s = 0; s < 3; s += 1) {
      ctx.fillStyle = s < stars ? UI.found : '#5b4a3c';
      ctx.beginPath();
      ctx.arc(tx + 5 + s * 7, y + 27, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = UI.rule;
    ctx.font = font(10, 900);
    ctx.fillText(MODE_MARK[rung.mode], tx + 12, y + 42);
  });
}
