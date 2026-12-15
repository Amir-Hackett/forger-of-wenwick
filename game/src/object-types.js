// Every kind of object a Wenwick scene is built from: its name, its size at scale 1, its painter
// and the traits a fake may change (a count, a pattern, a clock, a facing, a two-way detail).
import * as B from './paint-buildings.js';
import * as N from './paint-nature.js';
import * as C from './paint-creatures.js';
import * as T from './paint-things.js';

const t = (noun, w, h, paint, traits = {}) => ({ noun, w, h, paint, ...traits });

export const OBJECT_TYPES = {
  house: t('house', 76, 90, B.paintHouse, { count: [1, 4, 'windows'], pattern: true, variant: 'door' }),
  clockTower: t('clock tower', 62, 150, B.paintClockTower, { clock: true, count: [1, 3, 'windows'], pattern: true }),
  lighthouse: t('lighthouse', 44, 150, B.paintLighthouse, { count: [2, 4, 'stripes'], variant: 'lamp' }),
  windmill: t('windmill', 84, 146, B.paintWindmill, { count: [3, 5, 'sails'], asym: true }),
  stall: t('market stall', 100, 90, B.paintStall, { count: [3, 6, 'fruits'], pattern: true }),
  hut: t('ice hut', 56, 50, B.paintHut, { pattern: true, variant: 'window', asym: true }),
  tree: t('apple tree', 62, 80, N.paintTree, { count: [2, 6, 'apples'], variant: 'crown' }),
  pine: t('pine', 46, 82, N.paintPine, { count: [2, 4, 'tiers'], variant: 'star' }),
  bush: t('flower bush', 62, 32, N.paintBush, { count: [3, 6, 'flowers'] }),
  cloud: t('cloud', 80, 40, N.paintCloud, { asym: true }),
  moon: t('moon', 50, 50, N.paintMoon, { asym: true }),
  sun: t('sun', 60, 60, N.paintSun, { count: [6, 10, 'rays'] }),
  star: t('star', 14, 14, N.paintStar, { fixed: true }),
  pot: t('flower pot', 40, 56, N.paintFlowerPot, { count: [2, 5, 'blooms'], pattern: true }),
  mushroom: t('toadstool', 38, 36, N.paintMushroom, { count: [2, 5, 'spots'] }),
  hill: t('hill', 320, 80, N.paintHill, { fixed: true }),
  reeds: t('reeds', 40, 40, N.paintReeds, { count: [3, 5, 'reeds'] }),
  gull: t('gull', 36, 22, C.paintGull, { asym: true }),
  cat: t('cat', 42, 46, C.paintCat, { asym: true, pattern: true, variant: 'collar' }),
  sheep: t('sheep', 54, 38, C.paintSheep, { asym: true }),
  fish: t('fish', 36, 20, C.paintFish, { asym: true, pattern: true }),
  duck: t('duck', 36, 28, C.paintDuck, { asym: true }),
  butterfly: t('butterfly', 36, 30, C.paintButterfly, { pattern: true }),
  owl: t('owl', 30, 42, C.paintOwl, { pattern: true, variant: 'glance' }),
  boat: t('boat', 90, 88, T.paintBoat, { asym: true, pattern: true, count: [2, 4, 'portholes'] }),
  balloon: t('balloon', 36, 62, T.paintBalloon, { pattern: true }),
  lamp: t('street lamp', 24, 96, T.paintLamp, { variant: 'light' }),
  barrel: t('barrel', 32, 38, T.paintBarrel, { count: [2, 4, 'hoops'] }),
  crate: t('crate', 38, 34, T.paintCrate, { pattern: true, variant: 'brace' }),
  bunting: t('bunting', 170, 34, T.paintBunting, { count: [5, 9, 'flags'] }),
  kite: t('kite', 44, 78, T.paintKite, { pattern: true, asym: true }),
  cart: t('fruit cart', 78, 50, T.paintCart, { asym: true, pattern: true, count: [2, 5, 'melons'] }),
  snowman: t('snowman', 42, 72, T.paintSnowman, { count: [2, 4, 'buttons'], variant: 'hat' }),
  sled: t('sled', 58, 26, T.paintSled, { asym: true, pattern: true }),
  lantern: t('paper lantern', 24, 40, T.paintLantern, { pattern: true }),
  jar: t('jam jar', 32, 46, T.paintJar, { pattern: true, count: [1, 3, 'seeds'] }),
  beehive: t('beehive', 40, 46, T.paintBeehive, { count: [2, 4, 'bands'] }),
  signpost: t('signpost', 50, 66, T.paintSignpost, { asym: true, pattern: true, count: [1, 2, 'arms'] }),
  washing: t('washing line', 150, 46, T.paintWashingLine, { count: [3, 5, 'shirts'], pattern: true }),
  flag: t('flag', 40, 84, T.paintFlag, { asym: true, pattern: true }),
  can: t('watering can', 52, 36, T.paintWateringCan, { asym: true, pattern: true }),
};

/** Objects that stand on the ground and so cast a shadow (the light of Wenwick comes from the left). */
const GROUND_TYPES = ['tree', 'pine', 'cat', 'sheep', 'lamp', 'barrel', 'crate', 'cart', 'snowman', 'sled', 'beehive', 'signpost', 'pot', 'mushroom', 'can', 'hut', 'windmill', 'lighthouse', 'clockTower'];
for (const key of GROUND_TYPES) OBJECT_TYPES[key].ground = true;

/** The box an object covers in scene pixels: its size times its scale, widened for any tilt, centred on it. */
export function objectBox(o) {
  const type = OBJECT_TYPES[o.type];
  const cos = Math.abs(Math.cos(o.rot));
  const sin = Math.abs(Math.sin(o.rot));
  const w = (type.w * cos + type.h * sin) * o.s;
  const h = (type.w * sin + type.h * cos) * o.s;
  return { x: o.x - w / 2, y: o.y - h / 2, w, h };
}
