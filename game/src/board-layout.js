// Where everything sits on the fixed 1280x720 board: a slim top band, the two framed panels
// (the largest things on screen) and a slim bottom band. The canvas scales this to the window.

export const BOARD = { width: 1280, height: 720 };
export const SCENE = { width: 600, height: 520 };

export const TOP_BAND = { x: 0, y: 0, w: 1280, h: 92 };
export const BOTTOM_BAND = { x: 0, y: 648, w: 1280, h: 72 };

const FRAME = 8;
export const PANELS = [
  { side: 'left', x: 16 + FRAME, y: 112, w: SCENE.width, h: SCENE.height, frame: FRAME },
  { side: 'right', x: 1280 - 16 - FRAME - SCENE.width, y: 112, w: SCENE.width, h: SCENE.height, frame: FRAME },
];

/** The panel a board point falls in, or null. */
export function panelAt(x, y) {
  for (const panel of PANELS) {
    if (x >= panel.x && x < panel.x + panel.w && y >= panel.y && y < panel.y + panel.h) return panel;
  }
  return null;
}
