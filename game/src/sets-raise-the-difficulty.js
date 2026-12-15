// The ladder of eighteen sets: six paintings hung three times, each round with more fakes, a
// shorter clock, subtler kinds and a harder way of looking (mirror and lantern modes).
import { SCENES } from './scene-catalog.js';

const ROUNDS = [
  { grade: 'Sketch', counts: [6, 6, 7, 7, 7, 8], seconds: 150, weights: { 1: 0.6, 2: 0.4, 3: 0 }, subtle: false, modes: ['classic', 'classic', 'classic', 'mirror', 'classic', 'lantern'] },
  { grade: 'Study', counts: [8, 8, 9, 9, 9, 10], seconds: 140, weights: { 1: 0.2, 2: 0.5, 3: 0.3 }, subtle: false, modes: ['mirror', 'classic', 'lantern', 'mirror', 'classic', 'lantern'] },
  { grade: 'Masterwork', counts: [10, 10, 11, 11, 12, 12], seconds: 130, weights: { 1: 0.05, 2: 0.35, 3: 0.6 }, subtle: true, modes: ['mirror', 'lantern', 'classic', 'mirror', 'lantern', 'mirror'] },
];

export const FORGER_RESERVE = 2;

export const LADDER = ROUNDS.flatMap((round, r) =>
  SCENES.map((scene, i) => ({
    number: r * SCENES.length + i + 1,
    scene,
    grade: round.grade,
    count: round.counts[i],
    reserve: FORGER_RESERVE,
    seconds: round.seconds,
    weights: round.weights,
    subtle: round.subtle,
    mode: round.modes[i],
  })),
);
