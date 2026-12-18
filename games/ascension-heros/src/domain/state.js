import { WEAPON_KEYS } from "../config/weapons.js";
import { createLevel } from "../config/level.js";
import { VIEW, WORLD } from "../config/world.js";
import { mulberry32 } from "../math/rng.js";
import { createEnemy } from "./enemy-factory.js";
import { createHero } from "./hero-factory.js";

export function pickStartingWeapon(rng) {
  return WEAPON_KEYS[Math.floor(rng() * WEAPON_KEYS.length)];
}

export function createState(seed = 1) {
  const rng = mulberry32(seed);
  const level = createLevel();
  const weapon = pickStartingWeapon(rng);
  let nextId = 1;
  const enemies = level.enemySpawns.map((spawn, index) =>
    createEnemy(spawn, nextId++, index, level.platforms));
  return {
    seed,
    status: "ready",
    time: 0,
    nextId,
    hero: createHero(level.spawn, weapon),
    platforms: level.platforms,
    chests: level.chests,
    enemies,
    exit: level.exit,
    projectiles: [],
    effects: [],
    chestsOpened: 0,
    camera: { x: 0, y: WORLD.height - VIEW.height },
    message: "",
    messageTimer: 0,
  };
}

export function resetState(state, seed = 1) {
  Object.assign(state, createState(seed));
}
