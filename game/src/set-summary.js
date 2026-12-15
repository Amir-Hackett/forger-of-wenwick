// The appraisal after a set: the painting with every fake revealed, ringed and labelled with
// its kind; big stat tiles, stars, the ledger in words, and the ladder of sets ahead.
import { SCENE } from './board-layout.js';
import { INK, UI, font } from './wenwick-palette.js';
import { panelCanvases } from './panel-canvas-cache.js';
import { KIND_BY_KEY } from './difference-kinds.js';
import { ringRadius, drawBadge } from './mark-that-satisfies-each-find.js';
import { formatClock } from './countdown-timer.js';
import { accuracyOf, starsFor } from './star-rating.js';
import { drawLadderStrip } from './ladder-strip.js';
import { LADDER } from './sets-raise-the-difficulty.js';
import { isRunComplete } from './run-state.js';

const VIEW = { x: 28, y: 64, scale: 1.17 };

function text(ctx, value, x, y, size, color, align = 'left', weight = 900) {
  ctx.font = font(size, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(value, x, y);
}

export function drawStar(ctx, x, y, r, filled) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (i * Math.PI) / 5;
    ctx.lineTo(x + Math.sin(a) * rr, y - Math.cos(a) * rr);
  }
  ctx.closePath();
  ctx.fillStyle = filled ? UI.found : '#3a2b20';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
}

function tile(ctx, x, y, label, value, color) {
  ctx.fillStyle = '#2a1d15';
  ctx.beginPath();
  ctx.roundRect(x, y, 236, 76, 10);
  ctx.fill();
  ctx.strokeStyle = UI.bandEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, x + 14, y + 24, 13, UI.muted);
  text(ctx, value, x + 14, y + 64, 34, color);
}

export function drawSetSummary(ctx, state, quality) {
  const canvases = panelCanvases(state, quality);
  const won = state.result === 'won';
  ctx.fillStyle = UI.wood;
  ctx.fillRect(0, 0, 1280, 720);

  const w = SCENE.width * VIEW.scale;
  const h = SCENE.height * VIEW.scale;
  ctx.fillStyle = UI.gilt;
  ctx.fillRect(VIEW.x - 9, VIEW.y - 9, w + 18, h + 18);
  ctx.drawImage(canvases.right, VIEW.x, VIEW.y, w, h);
  text(ctx, `${state.rung.scene.name.toUpperCase()} · THE FORGER'S COPY, EVERY FAKE REVEALED`, VIEW.x, 40, 17, UI.gilt);

  const numberOf = new Map(state.foundOrder.map((index, n) => [index, n + 1]));
  let missed = 0;
  const rows = [];
  for (let i = 0; i < state.set.hung; i += 1) {
    const d = state.set.differences[i];
    const found = state.found.has(i);
    const label = found ? String(numberOf.get(i)) : `${state.found.size + ++missed}`;
    rows.push({ label, found, d });
    const cx = VIEW.x + (d.box.x + d.box.w / 2) * VIEW.scale;
    const cy = VIEW.y + (d.box.y + d.box.h / 2) * VIEW.scale;
    const r = ringRadius(d.box) * VIEW.scale;
    ctx.setLineDash(found ? [] : [9, 6]);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = found ? UI.found : UI.miss;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.setLineDash([]);
    drawBadge(ctx, cx + r * 0.72, cy - r * 0.72, label, found ? UI.found : UI.miss);
    const kind = KIND_BY_KEY[d.kind].name.toUpperCase();
    ctx.font = font(12, 900);
    const tw = ctx.measureText(kind).width + 12;
    const ty = Math.min(cy + r + 4, VIEW.y + h - 20);
    ctx.fillStyle = 'rgba(28, 19, 14, 0.85)';
    ctx.beginPath();
    ctx.roundRect(cx - tw / 2, ty, tw, 18, 5);
    ctx.fill();
    text(ctx, kind, cx, ty + 13, 12, found ? UI.found : UI.miss, 'center');
  }

  const X = 760;
  const runDone = isRunComplete(state);
  text(ctx, runDone ? 'RUN COMPLETE!' : won ? `SET ${state.rung.number} COMPLETE` : 'THE GALLERY CLOSED', X, 56, 38, won ? UI.found : UI.miss);
  text(ctx, `${state.rung.grade.toUpperCase()} · ${state.set.hung} FAKES · ${state.forged} FORGED BY MISSES`, X, 82, 15, UI.rule);
  const stars = starsFor(state);
  for (let i = 0; i < 3; i += 1) drawStar(ctx, X + 30 + i * 62, 122, 26, i < stars);
  text(ctx, ['NO STARS', 'FINISHED', 'QUICK EYE', 'MASTER INSPECTOR'][stars], X + 210, 132, 20, UI.text);

  tile(ctx, X, 160, 'TIME LEFT', formatClock(state.timeLeft), UI.text);
  tile(ctx, X + 250, 160, 'ACCURACY', `${accuracyOf(state)}%`, UI.good);
  tile(ctx, X, 246, 'SCORE', String(state.score), UI.found);
  tile(ctx, X + 250, 246, 'BEST STREAK', `x${Math.min(state.bestStreak, 5)}`, UI.rule);

  text(ctx, 'FORGERY LEDGER · DIFFERENCES HIDDEN BY DESIGN', X, 346, 13, UI.gilt);
  rows.sort((a, b) => Number(a.label) - Number(b.label));
  rows.slice(0, 12).forEach((row, n) => {
    const y = 366 + n * 17;
    text(ctx, row.label, X + 12, y, 13, row.found ? UI.found : UI.miss, 'center');
    text(ctx, `${KIND_BY_KEY[row.d.kind].name.toUpperCase()}:`, X + 26, y, 12, row.found ? UI.text : UI.miss);
    ctx.font = font(12, 900);
    const kw = ctx.measureText(`${KIND_BY_KEY[row.d.kind].name.toUpperCase()}: `).width;
    text(ctx, row.d.text, X + 26 + kw, y, 12, UI.muted, 'left', 600);
  });

  drawLadderStrip(ctx, state, X, 586);
  const next = LADDER[state.setIndex + 1];
  const prompt = !won ? 'R  RETRY THIS SET' : next ? `N  NEXT: SET ${next.number} · ${next.scene.name.toUpperCase()}` : `RUN SCORE ${state.runScore}`;
  text(ctx, prompt, X, 700, 17, UI.text);
}
