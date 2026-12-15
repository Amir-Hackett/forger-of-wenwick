// Builds the two panels' object lists from one scene: the original keeps every object (except
// those the Forger added only to the copy), the copy carries each hung fake. Fakes still in the
// Forger's reserve change nothing until his rule calls them in.
import { KIND_BY_KEY } from './difference-kinds.js';

export function buildPanels(objects, differences, hungCount) {
  const changed = new Map();
  for (let i = 0; i < hungCount; i += 1) changed.set(differences[i].objectIndex, differences[i]);
  const original = [];
  const copy = [];
  objects.forEach((o, index) => {
    const d = changed.get(index);
    if (!d) {
      original.push(o);
      copy.push(o);
      return;
    }
    if (KIND_BY_KEY[d.kind].addsToCopy) {
      copy.push(o);
      return;
    }
    original.push(o);
    if (d.after) copy.push(d.after);
  });
  return { original, copy };
}
