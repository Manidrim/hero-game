import { WEAPON_ORDER } from "../../../dernier-debout/src/config/weapons.js";
import { mulberry32 } from "../../../dernier-debout/src/math/rng.js";
import { PLATFORMS } from "../config/world.js";
import { createHero } from "./hero-factory.js";

export function createState(seed = 1) {
  const rng = mulberry32(seed);
  const startWeapon = pickStartingWeapon(rng);
  return {
    seed,
    rng,
    time: 0,
    gameOver: false,
    paused: false,
    started: false,
    pendingLevels: 0,
    offers: [],
    nextId: 1,
    spawnTimer: 0,
    lastElite: 0,
    cameraX: 0,
    maxDistance: 0,
    hero: createHero(startWeapon),
    platforms: PLATFORMS,
    enemies: [],
    projectiles: [],
    gems: [],
    meteors: [],
    singularities: [],
    effects: [],
    particles: [],
    rt: { [startWeapon]: { cd: 0, angle: 0 } },
  };
}

export function resetState(state, seed = 1) {
  Object.assign(state, createState(seed));
}

function pickStartingWeapon(rng) {
  return WEAPON_ORDER[Math.floor(rng() * WEAPON_ORDER.length)];
}
