// The slim bottom band: the two hint buttons with their costs and cooldowns, the Forgery
// Ledger, and the game's content totals.
import { UI, font } from './wenwick-palette.js';
import { LOUPE_COST, loupeCooldownShare, loupeReady } from './hint-narrows-never-reveals.js';
import { WHISPER_COST, whisperCooldownShare, whisperReady } from './whisper-hint-names-a-kind.js';
import { drawLedgerSeals, ledgerLine } from './forgery-ledger.js';
import { totalsLines } from './content-totals.js';

function label(ctx, value, x, y, size, color, align = 'left') {
  ctx.font = font(size, 900);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(value, x, y);
}

function hintButton(ctx, x, y, key, name, cost, ready, cooling) {
  ctx.fillStyle = ready ? '#16384a' : '#2a221c';
  ctx.beginPath();
  ctx.roundRect(x, y, 150, 40, 8);
  ctx.fill();
  if (cooling > 0) {
    ctx.fillStyle = 'rgba(127, 214, 255, 0.18)';
    ctx.fillRect(x, y, 150 * cooling, 40);
  }
  ctx.strokeStyle = ready ? UI.hint : UI.bandEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, 150, 40, 8);
  ctx.stroke();
  ctx.fillStyle = ready ? UI.hint : UI.muted;
  ctx.beginPath();
  ctx.roundRect(x + 8, y + 8, 24, 24, 5);
  ctx.fill();
  label(ctx, key, x + 20, y + 27, 16, '#0c1224', 'center');
  label(ctx, name, x + 40, y + 19, 15, ready ? UI.text : UI.muted);
  label(ctx, ready ? `−${cost}s · READY` : 'COOLING…', x + 40, y + 35, 12, ready ? UI.hint : UI.muted);
}

export function drawBottomBand(ctx, state) {
  ctx.fillStyle = UI.band;
  ctx.fillRect(0, 648, 1280, 72);
  ctx.fillStyle = UI.bandEdge;
  ctx.fillRect(0, 648, 1280, 2);

  label(ctx, 'HINTS NARROW, NEVER REVEAL', 20, 664, 11, UI.hint);
  hintButton(ctx, 20, 670, 'H', 'LOUPE', LOUPE_COST, loupeReady(state), loupeCooldownShare(state));
  hintButton(ctx, 180, 670, 'W', 'WHISPER', WHISPER_COST, whisperReady(state), whisperCooldownShare(state));

  label(ctx, 'FORGERY LEDGER · FAIR BUT NOT OBVIOUS', 350, 664, 11, UI.gilt);
  drawLedgerSeals(ctx, state, 362, 682);
  const line = ledgerLine(state);
  label(ctx, line.text, 350, 714, 15, line.color);

  const [a, b] = totalsLines();
  label(ctx, a, 1262, 676, 12, UI.muted, 'right');
  label(ctx, b, 1262, 694, 12, UI.muted, 'right');
  label(ctx, 'ARROWS + SPACE · TAB SWAPS PANEL · H W HINTS · P PAUSE', 1262, 712, 11, UI.muted, 'right');
}
