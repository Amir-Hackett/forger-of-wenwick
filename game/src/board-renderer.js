// Paints the hunt: the two framed paintings, every mark over them (finds, misses, the loupe,
// the lantern, the seeker), then the bands and the time-pressure glow. Drawing only.
import { PANELS, SCENE } from './board-layout.js';
import { UI, font } from './wenwick-palette.js';
import { panelCanvases } from './panel-canvas-cache.js';
import { drawFrame, drawPlate } from './panel-frames.js';
import { drawFoundMark, ringRadius } from './mark-that-satisfies-each-find.js';
import { drawMissMark } from './miss-markers.js';
import { drawFloaters } from './floating-points.js';
import { loupeNow } from './hint-narrows-never-reveals.js';
import { drawLoupeLens } from './loupe-lens-drawing.js';
import { drawLanternMask } from './lantern-mode-mask.js';
import { drawPressureVignette, drawTighteningEdge, frameTension } from './time-pressure-tightens-the-frame.js';
import { drawTopBand } from './top-band-hud.js';
import { drawBottomBand } from './bottom-band-hud.js';
import { drawCursor } from './keyboard-cursor.js';
import { sceneToPanelX } from './hit-test.js';

export function drawHunt(ctx, state, quality) {
  const mode = state.rung.mode;
  const canvases = panelCanvases(state, quality);
  const tension = frameTension(state);
  ctx.fillStyle = UI.wood;
  ctx.fillRect(0, 0, 1280, 720);

  for (const panel of PANELS) {
    drawFrame(ctx, panel, mode, tension.tighten, tension.warm);
    const picture = canvases[panel.side];
    ctx.save();
    if (panel.side === 'right' && mode === 'mirror') {
      ctx.translate(panel.x + SCENE.width, panel.y);
      ctx.scale(-1, 1);
      ctx.drawImage(picture, 0, 0, SCENE.width, SCENE.height);
    } else {
      ctx.drawImage(picture, panel.x, panel.y, SCENE.width, SCENE.height);
    }
    ctx.restore();
  }

  for (const panel of PANELS) {
    const px = (x) => sceneToPanelX(panel, x, mode);
    ctx.save();
    ctx.beginPath();
    ctx.rect(panel.x, panel.y, panel.w, panel.h);
    ctx.clip();
    if (panel.side === 'right' && mode === 'lantern') drawLanternMask(ctx, panel, px(state.cursor.x), panel.y + state.cursor.y);
    const lens = loupeNow(state);
    if (lens) drawLoupeLens(ctx, panel, px(lens.x), panel.y + lens.y, lens.r, lens.age);
    for (const m of state.misses) drawMissMark(ctx, px(m.x), panel.y + m.y, state.clock - m.at, m.forged);
    drawTighteningEdge(ctx, panel, tension);
    state.foundOrder.forEach((index, n) => {
      const box = state.set.differences[index].box;
      drawFoundMark(ctx, px(box.x + box.w / 2), panel.y + box.y + box.h / 2, box, n + 1, state.clock - state.foundAt.get(index));
    });
    if (state.phase === 'lost') drawUnfoundReveal(ctx, state, panel, px);
    if (state.phase === 'play' || state.phase === 'paused') drawCursor(ctx, px(state.cursor.x), panel.y + state.cursor.y, state.cursor.side === panel.side);
    drawFloaters(ctx, state.floaters, state.clock, px, panel.y);
    ctx.restore();
    drawPlate(ctx, panel, mode);
  }

  drawPressureVignette(ctx, state);
  drawTopBand(ctx, state);
  drawBottomBand(ctx, state);
  if (state.phase === 'paused') drawBanner(ctx, 'PAUSED', 'P to return to the gallery');
  if (state.phase === 'won') drawBanner(ctx, 'EVERY FAKE FOUND!', 'The appraisal follows…');
  if (state.phase === 'lost') drawBanner(ctx, 'THE GALLERY CLOSED', 'Here is what the Forger got away with…');
}

function drawUnfoundReveal(ctx, state, panel, px) {
  for (let i = 0; i < state.set.hung; i += 1) {
    if (state.found.has(i)) continue;
    const box = state.set.differences[i].box;
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = UI.miss;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px(box.x + box.w / 2), panel.y + box.y + box.h / 2, ringRadius(box), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawBanner(ctx, title, sub) {
  ctx.fillStyle = 'rgba(28, 19, 14, 0.88)';
  ctx.fillRect(340, 318, 600, 96);
  ctx.strokeStyle = UI.gilt;
  ctx.lineWidth = 3;
  ctx.strokeRect(340, 318, 600, 96);
  ctx.textAlign = 'center';
  ctx.fillStyle = UI.found;
  ctx.font = font(36, 900);
  ctx.fillText(title, 640, 364);
  ctx.fillStyle = UI.text;
  ctx.font = font(17, 700);
  ctx.fillText(sub, 640, 396);
}
