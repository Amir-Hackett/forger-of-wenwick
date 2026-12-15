// Replays a scripted hunt from the URL through the real rules, so a test or a screenshot shows
// exactly what play produces. ?play=f0.f3.t12.m.h.w.c300_200.n
//   fN find hung fake N · m miss on a clear spot (mX_Y at X,Y) · h loupe · w whisper
//   tS let S seconds of play pass · cX_Y put the seeker at X,Y · n go on from a summary
import { SCENE } from './board-layout.js';
import { askLoupe, askWhisper, nextSet, tick } from './run-state.js';
import { insideAnyFake } from './hit-test.js';
import { pressAt } from './press-at-panel.js';

const STEP = 1 / 60;

function clearSpot(state, n) {
  for (let k = 0; k < 400; k += 1) {
    const x = 60 + ((k * 137 + n * 211) % (SCENE.width - 120));
    const y = 60 + ((k * 89 + n * 157) % (SCENE.height - 120));
    if (!insideAnyFake(state, x, y) && !state.set.differences.some((d) => x >= d.box.x - 20 && x <= d.box.x + d.box.w + 20 && y >= d.box.y - 20 && y <= d.box.y + d.box.h + 20)) return { x, y };
  }
  return { x: 10, y: 10 };
}

export function passTime(state, seconds) {
  for (let t = 0; t < seconds - 1e-9; t += STEP) tick(state, Math.min(STEP, seconds - t));
}

export function runReplay(state, script) {
  let misses = 0;
  let presses = 0;
  for (const token of script.split('.').filter(Boolean)) {
    const op = token[0];
    const arg = token.slice(1);
    if (op === 'f') {
      const d = state.set.differences[Number(arg)];
      if (d) pressAt(state, presses++ % 2 ? 'right' : 'left', d.box.x + d.box.w / 2, d.box.y + d.box.h / 2);
    } else if (op === 'm') {
      const [mx, my] = arg.split('_').map(Number);
      const spot = arg && !insideAnyFake(state, mx, my) ? { x: mx, y: my } : clearSpot(state, misses++);
      pressAt(state, 'left', spot.x, spot.y);
    } else if (op === 'h') askLoupe(state);
    else if (op === 'w') askWhisper(state);
    else if (op === 't') passTime(state, Number(arg));
    else if (op === 'c') {
      const [x, y] = arg.split('_').map(Number);
      Object.assign(state.cursor, { x, y });
    } else if (op === 'n') {
      passTime(state, 2);
      nextSet(state);
    }
  }
}
