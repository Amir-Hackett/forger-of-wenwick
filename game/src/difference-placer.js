// Chooses which objects the Forger changes and how: kinds are drawn by the set's subtlety
// weights, every fake passes the fairness check, no two fakes share ground, and no kind takes
// more than its share, so a set is a mix to read, not one trick repeated.
import { DIFFERENCE_KINDS } from './difference-kinds.js';
import { OBJECT_TYPES } from './object-types.js';
import { hitBoxOf, isFairSize, isMostlyHidden, keepsClear } from './difference-is-fair-size-check.js';

function pickKind(rng, weights, candidates) {
  const total = candidates.reduce((sum, k) => sum + (weights[k.tier] ?? 0), 0);
  if (total <= 0) return null;
  let roll = rng.next() * total;
  for (const k of candidates) {
    roll -= weights[k.tier] ?? 0;
    if (roll <= 0) return k;
  }
  return candidates[candidates.length - 1];
}

/**
 * Place `wanted` fakes (the first `count` hung at the start, the rest the Forger's reserve)
 * on a scene's objects. Returns differences in placement order.
 */
export function placeDifferences(objects, plan, rng) {
  const wanted = plan.count + plan.reserve;
  const perKindCap = Math.max(2, Math.ceil(wanted / 4));
  const used = {};
  const placed = [];
  const taken = new Set();
  const once = rng.shuffle(objects.map((_, i) => i));
  // First pass keeps to well-exposed objects; the second accepts a little more cover.
  const passes = [...once.map((i) => [i, 0.35]), ...once.map((i) => [i, 0.6])];
  for (const [index, coverLimit] of passes) {
    if (placed.length >= wanted) break;
    const o = objects[index];
    if (OBJECT_TYPES[o.type].fixed || taken.has(index) || isMostlyHidden(objects, index, coverLimit)) continue;
    const candidates = DIFFERENCE_KINDS.filter((k) => (used[k.key] ?? 0) < perKindCap && k.applies(o, plan.mode));
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const kind = pickKind(rng, plan.weights, candidates);
      if (!kind) break;
      const after = kind.apply(o, rng, plan.subtle);
      if (!isFairSize(o, after)) continue;
      const box = hitBoxOf(o, after);
      if (!keepsClear(box, placed)) continue;
      used[kind.key] = (used[kind.key] ?? 0) + 1;
      taken.add(index);
      placed.push({ objectIndex: index, kind: kind.key, before: o, after, box, text: kind.phrase(o, after ?? o) });
      break;
    }
  }
  return placed;
}
