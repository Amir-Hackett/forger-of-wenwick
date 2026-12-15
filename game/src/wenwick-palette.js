// The one palette of Wenwick: every scene, both panels and the whole interface draw from these
// swatches, outlined in the same brown ink, so a thumbnail reads as one painted world.

export const INK = '#2b1d14';

export const SWATCH = {
  brick: '#c8553d',
  gold: '#e9b44c',
  teal: '#2a7f7a',
  blue: '#3d6b9e',
  leaf: '#6a994e',
  plum: '#7d4e7a',
  cream: '#f3e3c3',
  bark: '#8a5a3b',
  snow: '#f6f1e7',
  slate: '#50586b',
  orange: '#e07a3f',
  rose: '#e39a9a',
  moss: '#3f6b3a',
  sky: '#9cc5d8',
};

/** Swatches a fake may recolour an object into: each far enough from the others to be fair. */
export const RECOLOUR_SET = ['#c8553d', '#e9b44c', '#2a7f7a', '#3d6b9e', '#6a994e', '#7d4e7a', '#f3e3c3', '#e07a3f', '#50586b'];

export const UI = {
  wood: '#1c130e',
  band: '#2a1d15',
  bandEdge: '#4a3324',
  gilt: '#d9a441',
  giltDark: '#8c6420',
  text: '#fff4dc',
  muted: '#c9b28f',
  found: '#ffd23f',
  left: '#ff8a3d',
  miss: '#ff4b3e',
  rule: '#ff9a62',
  hint: '#7fd6ff',
  good: '#8fe388',
};

export const FONT = '"Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif';

export function font(size, weight = 800) {
  return `${weight} ${size}px ${FONT}`;
}
