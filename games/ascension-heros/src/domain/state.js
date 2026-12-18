import { LEVEL_TRANSITION_HEAL } from "../config/balance.js";
import { WEAPON_KEYS } from "../config/weapons.js";
import { mulberry32 } from "../math/rng.js";
import { createHero } from "./hero-factory.js";
import { applyLevel } from "./level-state.js";
import { createSideLevel } from "./side-level.js";
import { createTopLevel } from "./top-level.js";

export function pickStartingWeapon(rng, excludedWeapon = null) {
  const available = WEAPON_KEYS.filter((weapon) => weapon !== excludedWeapon);
  return available[Math.floor(rng() * available.length)];
}

export function advanceLevel(state) {
  if (state.levelNumber !== 1) return;
  const level = createTopLevel(state.seed);
  const previous = state.hero;
  const hero = createHero(level.spawn, previous.weapon);
  Object.assign(hero, {
    hp: Math.min(previous.maxHp, previous.hp + LEVEL_TRANSITION_HEAL),
    maxHp: previous.maxHp,
    shield: previous.maxShield,
    maxShield: previous.maxShield,
    weaponLevel: previous.weaponLevel,
    kills: previous.kills,
  });
  applyLevel(state, level, hero);
  state.message = "Niveau 2 : le labyrinthe vu du dessus ! Z/Q/S/D pour te déplacer.";
  state.messageTimer = 4;
}

export function createState(seed = 1, levelNumber = 1, excludedWeapon = null) {
  const rng = mulberry32(seed);
  const weapon = pickStartingWeapon(rng, excludedWeapon);
  const level = createSideLevel(seed);
  const state = { seed, status: "ready", time: 0, message: "", messageTimer: 0 };
  applyLevel(state, level, createHero(level.spawn, weapon));
  if (levelNumber === 2) advanceLevel(state);
  return state;
}

export function resetState(state, seed = 1, levelNumber = 1, excludedWeapon = null) {
  Object.assign(state, createState(seed, levelNumber, excludedWeapon));
}
