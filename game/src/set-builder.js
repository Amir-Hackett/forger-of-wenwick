// Turns one rung of the ladder and a run seed into a playable set: the painting's objects, its
// placed fakes (hung and in reserve) and the two panels' object lists.
import { createRandom, mixSeed } from './seeded-random.js';
import { placeDifferences } from './difference-placer.js';
import { buildPanels } from './forger-copy.js';

export function buildSet(rung, runSeed) {
  const seed = mixSeed(runSeed, rung.number);
  const sceneRng = createRandom(seed);
  const objects = rung.scene.build(sceneRng);
  // Place the fakes; on the rare layout that cannot take its full count, try the next fake seed.
  let differences = [];
  for (let attempt = 0; attempt < 8 && differences.length < rung.count + rung.reserve; attempt += 1) {
    const tried = placeDifferences(objects, rung, createRandom((seed ^ 0x6d2b79f5) + attempt * 104729));
    if (tried.length > differences.length) differences = tried;
  }
  const hung = Math.min(rung.count, differences.length);
  return { rung, seed, objects, differences, hung, panels: buildPanels(objects, differences, hung) };
}

/** Hang one more fake from the reserve; returns its index or -1 when the reserve is empty. */
export function hangReserveFake(set) {
  if (set.hung >= set.differences.length) return -1;
  set.hung += 1;
  set.panels = buildPanels(set.objects, set.differences, set.hung);
  return set.hung - 1;
}
