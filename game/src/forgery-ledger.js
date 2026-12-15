// The Forgery Ledger: one wax seal per hung fake. A found fake's seal turns gold with its
// number and its line names what the Forger changed ("the boat faces the other way"); an
// unfound fake stays sealed in red wax, unless a Whisper has named its kind.
import { INK, UI, font } from './wenwick-palette.js';
import { KIND_BY_KEY } from './difference-kinds.js';

export function ledgerLine(state) {
  if (state.whisper.last !== null && state.clock - state.whisper.at < 6 && !state.found.has(state.whisper.last)) {
    const kind = KIND_BY_KEY[state.set.differences[state.whisper.last].kind].name.toUpperCase();
    return { text: `WHISPER: one sealed fake is ${kind}`, color: UI.hint };
  }
  const last = state.foundOrder[state.foundOrder.length - 1];
  if (last === undefined) return { text: 'Seals break as you find each fake.', color: UI.muted };
  const d = state.set.differences[last];
  return { text: `#${state.foundOrder.length}  ${d.text} — ${KIND_BY_KEY[d.kind].name.toUpperCase()}`, color: UI.text };
}

export function drawLedgerSeals(ctx, state, x, y, gap = 27) {
  const numberOf = new Map(state.foundOrder.map((index, n) => [index, n + 1]));
  for (let i = 0; i < state.set.hung; i += 1) {
    const cx = x + i * gap;
    const found = state.found.has(i);
    ctx.beginPath();
    ctx.arc(cx, y, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = found ? UI.found : state.whispered.has(i) ? UI.hint : '#a3231a';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = found ? INK : '#ffd9c9';
    ctx.font = font(13, 900);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = found ? String(numberOf.get(i)) : state.whispered.has(i) ? KIND_BY_KEY[state.set.differences[i].kind].name[0] : '?';
    ctx.fillText(label, cx, y + 1);
  }
}
