import { VANISHED } from './fakes/fake-vanished.js';
import { ADDED } from './fakes/fake-added.js';
import { RECOLOURED } from './fakes/fake-recoloured.js';
import { RESIZED } from './fakes/fake-resized.js';
import { MOVED } from './fakes/fake-moved.js';
import { MIRRORED } from './fakes/fake-mirrored.js';
import { COUNT_CHANGED } from './fakes/fake-count-changed.js';
import { PATTERN_CHANGED } from './fakes/fake-pattern-changed.js';
import { CLOCK_TIME } from './fakes/fake-clock-time.js';
import { TILTED } from './fakes/fake-tilted.js';
import { SHADOW_MISMATCH } from './fakes/fake-shadow-mismatch.js';
import { DETAIL_SWAPPED } from './fakes/fake-detail-swapped.js';

export const DIFFERENCE_KINDS = [VANISHED, ADDED, RECOLOURED, RESIZED, MOVED, MIRRORED, COUNT_CHANGED, PATTERN_CHANGED, CLOCK_TIME, TILTED, SHADOW_MISMATCH, DETAIL_SWAPPED];

export const KIND_BY_KEY = Object.fromEntries(DIFFERENCE_KINDS.map((k) => [k.key, k]));
