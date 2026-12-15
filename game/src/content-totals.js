// The game's real content totals, counted from the ladder, the catalogue and the kinds
// themselves (never typed in), for the strip on screen.
import { LADDER } from './sets-raise-the-difficulty.js';
import { SCENES } from './scene-catalog.js';
import { DIFFERENCE_KINDS } from './difference-kinds.js';
import { OBJECT_TYPES } from './object-types.js';

export const HUNT_MODES = ['classic', 'mirror', 'lantern'];
export const HINT_TYPES = ['Loupe', 'Whisper'];

export const TOTALS = {
  scenes: SCENES.length,
  sets: LADDER.length,
  fakes: LADDER.reduce((sum, r) => sum + r.count, 0),
  forged: LADDER.reduce((sum, r) => sum + r.reserve, 0),
  kinds: DIFFERENCE_KINDS.length,
  modes: new Set(LADDER.map((r) => r.mode)).size,
  hints: HINT_TYPES.length,
  objects: Object.keys(OBJECT_TYPES).length,
};

export function totalsLines() {
  const t = TOTALS;
  return [
    `${t.scenes} SCENES · ${t.sets} SETS · ${t.fakes} FAKES + UP TO ${t.forged} FORGED`,
    `${t.kinds} KINDS OF FAKE · ${t.modes} MODES · ${t.hints} HINTS · ${t.objects} OBJECT TYPES`,
  ];
}
