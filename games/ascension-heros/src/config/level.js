import { CHEST, HERO } from "./balance.js";
import { WORLD } from "./world.js";

const GROUND_Y = 2280;
const PLATFORM_HEIGHT = 24;

function solid(id, x, y, w, h) {
  return { id, x, y, w, h, oneWay: false };
}

function platform(id, x, y, w) {
  return { id, x, y, w, h: PLATFORM_HEIGHT, oneWay: true };
}

function guard(platformId, x, minX, maxX) {
  return { type: "garde", platformId, x, minX, maxX, direction: 1 };
}

function bat(x, y, minX, maxX) {
  return { type: "chauve-souris", x, y, baseY: y, minX, maxX, direction: 1 };
}

function chest(id, x, platformY) {
  return { id, x, y: platformY - CHEST.height, w: CHEST.width, h: CHEST.height, opened: false, guarded: true };
}

export function createLevel() {
  return {
    spawn: { x: 90, y: GROUND_Y - HERO.height },
    platforms: [
      solid("sol", 0, GROUND_Y, WORLD.width, WORLD.height - GROUND_Y),
      platform("p1", 350, 2160, 260),
      platform("p2", 700, 2040, 240),
      platform("p3", 1030, 1920, 250),
      platform("p4", 1370, 1800, 260),
      platform("p5", 1720, 1680, 300),
      platform("p6", 2110, 1560, 260),
      platform("p7", 2460, 1440, 240),
      platform("p8", 2790, 1320, 260),
      platform("p9", 3140, 1200, 240),
      platform("p10", 3470, 1080, 300),
      platform("p11", 3860, 1080, 220),
      platform("p12", 4170, 960, 250),
      platform("p13", 4510, 840, 300),
      platform("p14", 4900, 720, 240),
      platform("p15", 5230, 600, 250),
      platform("p16", 5570, 480, 260),
      platform("p17", 5920, 360, 280),
      platform("p18", 6290, 240, 300),
      platform("p19", 6680, 240, 420),
    ],
    chests: [
      chest("coffre-1", 1850, 1680),
      chest("coffre-2", 4620, 840),
      chest("coffre-3", 6040, 360),
    ],
    enemySpawns: [
      guard("p1", 480, 370, 580),
      guard("p2", 820, 720, 900),
      bat(1150, 1810, 1050, 1270),
      guard("p4", 1490, 1390, 1600),
      guard("p5", 1780, 1740, 1980),
      guard("p5", 1940, 1780, 1990),
      bat(2250, 1450, 2140, 2350),
      guard("p7", 2560, 2480, 2670),
      guard("p8", 2910, 2810, 3020),
      bat(3260, 1090, 3160, 3360),
      guard("p10", 3590, 3490, 3740),
      guard("p11", 3950, 3880, 4050),
      bat(4300, 850, 4200, 4400),
      guard("p13", 4560, 4530, 4770),
      guard("p13", 4740, 4560, 4790),
      bat(5020, 610, 4920, 5120),
      guard("p15", 5340, 5250, 5450),
      bat(5700, 370, 5590, 5810),
      guard("p17", 5970, 5940, 6170),
      guard("p17", 6140, 5980, 6190),
      guard("p18", 6410, 6310, 6560),
      guard("p19", 6760, 6700, 7040),
    ],
    exit: { x: 6900, y: 140, w: 70, h: 100 },
  };
}
