// Fits the fixed 1280x720 board into the window at any size and maps window points back onto
// the board.
import { BOARD } from './board-layout.js';

export function createCanvasView(canvas) {
  const view = { scale: 1, x: 0, y: 0, ratio: 1 };
  function resize() {
    view.ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * view.ratio);
    canvas.height = Math.round(window.innerHeight * view.ratio);
    view.scale = Math.min(canvas.width / BOARD.width, canvas.height / BOARD.height);
    view.x = (canvas.width - BOARD.width * view.scale) / 2;
    view.y = (canvas.height - BOARD.height * view.scale) / 2;
  }
  resize();
  window.addEventListener('resize', resize);
  return {
    view,
    /** A window (CSS pixel) point on the board. */
    toBoard(clientX, clientY) {
      return { x: (clientX * view.ratio - view.x) / view.scale, y: (clientY * view.ratio - view.y) / view.scale };
    },
    /** The transform to draw the board with, and the picture quality the panels need. */
    begin(ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#120c08';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
      return Math.max(1, Math.min(3, Math.ceil(view.scale)));
    },
  };
}
