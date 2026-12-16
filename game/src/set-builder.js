import { createRandom, mixSeed } from './seeded-random.js';
import { placeDifferences } from './difference-placer.js';
import { buildPanels } from './forger-copy.js';

export function buildSet(rung, runSeed) {
  const seed = mixSeed(runSeed, rung.number);
  const sceneRng = createRandom(seed);
  const objects = rung.scene.build(sceneRng);
  let differences = [];
  for (let attempt = 0; attempt < 8 && differences.length < rung.count + rung.reserve; attempt += 1) {
    const tried = placeDifferences(objects, rung, createRandom((seed ^ 0x6d2b79f5) + attempt * 104729));
    if (tried.length > differences.length) differences = tried;
  }
  const hung = Math.min(rung.count, differences.length);
  return { rung, seed, objects, differences, hung, panels: buildPanels(objects, differences, hung) };
}

export function hangReserveFake(set) {
  if (set.hung >= set.differences.length) return -1;
  set.hung += 1;
  set.panels = buildPanels(set.objects, set.differences, set.hung);
  return set.hung - 1;
}
