import { paintHouse } from './painters/paint-house.js';
import { paintClockTower } from './painters/paint-clock-tower.js';
import { paintLighthouse } from './painters/paint-lighthouse.js';
import { paintWindmill } from './painters/paint-windmill.js';
import { paintStall } from './painters/paint-market-stall.js';
import { paintHut } from './painters/paint-ice-hut.js';
import { paintWell } from './painters/paint-well.js';
import { paintFountain } from './painters/paint-fountain.js';
import { paintShopSign } from './painters/paint-shop-sign.js';
import { paintBench } from './painters/paint-bench.js';
import { paintTree } from './painters/paint-apple-tree.js';
import { paintPine } from './painters/paint-pine.js';
import { paintBush } from './painters/paint-flower-bush.js';
import { paintCloud } from './painters/paint-cloud.js';
import { paintMoon } from './painters/paint-moon.js';
import { paintSun } from './painters/paint-sun.js';
import { paintStar } from './painters/paint-star.js';
import { paintFlowerPot } from './painters/paint-flower-pot.js';
import { paintMushroom } from './painters/paint-toadstool.js';
import { paintReeds } from './painters/paint-reeds.js';
import { paintLilyPad } from './painters/paint-lily-pad.js';
import { paintGull } from './painters/paint-gull.js';
import { paintCat } from './painters/paint-cat.js';
import { paintSheep } from './painters/paint-sheep.js';
import { paintFish } from './painters/paint-fish.js';
import { paintDuck } from './painters/paint-duck.js';
import { paintButterfly } from './painters/paint-butterfly.js';
import { paintOwl } from './painters/paint-owl.js';
import { paintPerson } from './painters/paint-townsfolk.js';
import { paintDog } from './painters/paint-dog.js';
import { paintBoat } from './painters/paint-boat.js';
import { paintBalloon } from './painters/paint-balloon.js';
import { paintLamp } from './painters/paint-street-lamp.js';
import { paintBarrel } from './painters/paint-barrel.js';
import { paintCrate } from './painters/paint-crate.js';
import { paintBunting } from './painters/paint-bunting.js';
import { paintKite } from './painters/paint-kite.js';
import { paintCart } from './painters/paint-fruit-cart.js';
import { paintSnowman } from './painters/paint-snowman.js';
import { paintSled } from './painters/paint-sled.js';
import { paintLantern } from './painters/paint-paper-lantern.js';
import { paintJar } from './painters/paint-jam-jar.js';
import { paintBeehive } from './painters/paint-beehive.js';
import { paintSignpost } from './painters/paint-signpost.js';
import { paintWashingLine } from './painters/paint-washing-line.js';
import { paintFlag } from './painters/paint-flag.js';
import { paintWateringCan } from './painters/paint-watering-can.js';
import { paintUmbrella } from './painters/paint-umbrella.js';
import { paintBlanket } from './painters/paint-picnic-blanket.js';

const t = (noun, w, h, paint, traits = {}) => ({ noun, w, h, paint, ...traits });

export const OBJECT_TYPES = {
  house: t('house', 76, 90, paintHouse, { count: [1, 4, 'windows'], pattern: true, variant: 'door' }),
  clockTower: t('clock tower', 62, 150, paintClockTower, { clock: true, count: [1, 3, 'windows'], pattern: true }),
  lighthouse: t('lighthouse', 44, 150, paintLighthouse, { count: [2, 4, 'stripes'], variant: 'lamp' }),
  windmill: t('windmill', 84, 146, paintWindmill, { count: [3, 5, 'sails'], asym: true }),
  stall: t('market stall', 100, 90, paintStall, { count: [3, 6, 'fruits'], pattern: true }),
  hut: t('ice hut', 56, 50, paintHut, { pattern: true, variant: 'window', asym: true }),
  well: t('well', 60, 72, paintWell, { pattern: true, variant: 'bucket' }),
  fountain: t('fountain', 92, 72, paintFountain, { count: [2, 4, 'jets'], pattern: true }),
  shopSign: t('shop sign', 44, 48, paintShopSign, { variant: 'emblem' }),
  bench: t('bench', 72, 36, paintBench, { count: [2, 3, 'slats'], pattern: true }),
  tree: t('apple tree', 62, 80, paintTree, { count: [2, 6, 'apples'], variant: 'crown' }),
  pine: t('pine', 46, 86, paintPine, { count: [2, 4, 'tiers'], variant: 'star' }),
  bush: t('flower bush', 62, 32, paintBush, { count: [3, 6, 'flowers'] }),
  cloud: t('cloud', 80, 40, paintCloud, { asym: true }),
  moon: t('moon', 50, 50, paintMoon, { asym: true }),
  sun: t('sun', 60, 60, paintSun, { count: [6, 10, 'rays'] }),
  star: t('star', 14, 14, paintStar, { fixed: true }),
  pot: t('flower pot', 40, 56, paintFlowerPot, { count: [2, 5, 'blooms'], pattern: true }),
  mushroom: t('toadstool', 38, 36, paintMushroom, { count: [2, 5, 'spots'] }),
  reeds: t('reeds', 40, 40, paintReeds, { count: [3, 5, 'reeds'] }),
  lilypad: t('lily pad', 42, 20, paintLilyPad, { variant: 'flower' }),
  gull: t('gull', 36, 22, paintGull, { asym: true }),
  cat: t('cat', 42, 46, paintCat, { asym: true, pattern: true, variant: 'collar' }),
  sheep: t('sheep', 54, 38, paintSheep, { asym: true }),
  fish: t('fish', 36, 20, paintFish, { asym: true, pattern: true }),
  duck: t('duck', 36, 28, paintDuck, { asym: true }),
  butterfly: t('butterfly', 36, 30, paintButterfly, { pattern: true }),
  owl: t('owl', 30, 42, paintOwl, { pattern: true, variant: 'eyes' }),
  person: t('townsperson', 30, 58, paintPerson, { asym: true, pattern: true, variant: 'hat' }),
  dog: t('dog', 46, 32, paintDog, { asym: true, variant: 'collar' }),
  boat: t('boat', 90, 88, paintBoat, { asym: true, pattern: true, count: [2, 4, 'portholes'] }),
  balloon: t('balloon', 36, 62, paintBalloon, { pattern: true }),
  lamp: t('street lamp', 24, 100, paintLamp, { variant: 'light' }),
  barrel: t('barrel', 32, 38, paintBarrel, { count: [2, 4, 'hoops'] }),
  crate: t('crate', 38, 34, paintCrate, { pattern: true, variant: 'brace' }),
  bunting: t('bunting', 170, 34, paintBunting, { count: [5, 9, 'flags'] }),
  kite: t('kite', 44, 78, paintKite, { pattern: true, asym: true }),
  cart: t('fruit cart', 80, 50, paintCart, { asym: true, pattern: true, count: [2, 5, 'melons'] }),
  snowman: t('snowman', 42, 72, paintSnowman, { count: [2, 4, 'buttons'], variant: 'hat' }),
  sled: t('sled', 58, 26, paintSled, { asym: true }),
  lantern: t('paper lantern', 24, 40, paintLantern, { pattern: true }),
  jar: t('jam jar', 32, 46, paintJar, { pattern: true, count: [1, 3, 'seeds'] }),
  beehive: t('beehive', 40, 46, paintBeehive, { count: [2, 4, 'bands'] }),
  signpost: t('signpost', 50, 66, paintSignpost, { asym: true, pattern: true, count: [1, 2, 'arms'] }),
  washing: t('washing line', 150, 46, paintWashingLine, { count: [3, 5, 'shirts'], pattern: true }),
  flag: t('flag', 40, 84, paintFlag, { asym: true }),
  can: t('watering can', 56, 36, paintWateringCan, { asym: true, pattern: true }),
  umbrella: t('umbrella', 50, 58, paintUmbrella, { asym: true, pattern: true }),
  blanket: t('picnic blanket', 94, 28, paintBlanket, { pattern: true, count: [1, 4, 'apples'] }),
};

const GROUND_TYPES = ['tree', 'pine', 'cat', 'sheep', 'lamp', 'barrel', 'crate', 'cart', 'snowman', 'sled', 'beehive', 'signpost', 'pot', 'mushroom', 'can', 'hut', 'windmill', 'lighthouse', 'clockTower', 'person', 'dog', 'well', 'fountain', 'bench'];
for (const key of GROUND_TYPES) OBJECT_TYPES[key].ground = true;

export function objectBox(o) {
  const type = OBJECT_TYPES[o.type];
  const cos = Math.abs(Math.cos(o.rot));
  const sin = Math.abs(Math.sin(o.rot));
  const w = (type.w * cos + type.h * sin) * o.s;
  const h = (type.w * sin + type.h * cos) * o.s;
  return { x: o.x - w / 2, y: o.y - h / 2, w, h };
}
