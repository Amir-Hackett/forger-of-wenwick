// Seeded randomness: one seed always paints the same scene and hides the same fakes,
// so every set replays exactly and a screenshot is a repeatable render.

export function createRandom(seed) {
  let state = (seed >>> 0) || 1;
  function next() {
    state = (state + 0x9e3779b9) | 0;
    let t = state ^ (state >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t ^= t >>> 15;
    t = Math.imul(t, 0x735a2d97);
    t ^= t >>> 15;
    return (t >>> 0) / 4294967296;
  }
  return {
    next,
    range(min, max) {
      return min + next() * (max - min);
    },
    int(min, max) {
      return Math.floor(min + next() * (max - min + 1));
    },
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    chance(p) {
      return next() < p;
    },
    shuffle(list) {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
  };
}

/** Mixes a set number and a run seed into one scene seed. */
export function mixSeed(runSeed, setNumber) {
  let h = Math.imul((runSeed >>> 0) ^ 0x5bd1e995, 0x01000193);
  h ^= Math.imul(setNumber + 17, 0x27d4eb2d);
  h ^= h >>> 13;
  return h >>> 0;
}
