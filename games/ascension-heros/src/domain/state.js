import { LEVEL_TRANSITION_HEAL } from "../config/balance.js";
import { DEFAULT_DIFFICULTY } from "../config/difficulty.js";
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
  if (state.levelNumber !== 1 || state.pendingLevelUps > 0) return;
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
    playerLevel: previous.playerLevel,
    xp: previous.xp,
    xpNext: previous.xpNext,
    spells: previous.spells.map((spell) => ({ ...spell, cooldown: 0 })),
  });
  applyLevel(state, level, hero);
  state.message = "Niveau 2 : le labyrinthe vu du dessus ! Z/Q/S/D pour te déplacer.";
  state.messageTimer = 4;
}

export function createState(seed = 1, levelNumber = 1, excludedWeapon = null, difficulty = DEFAULT_DIFFICULTY) {
  const rng = mulberry32(seed);
  const weapon = pickStartingWeapon(rng, excludedWeapon);
  const level = createSideLevel(seed);
  const state = {
    seed,
    status: "ready",
    time: 0,
    message: "",
    messageTimer: 0,
    difficulty,
    spellRng: mulberry32((seed ^ 0x9e3779b9) >>> 0),
    pendingLevelUps: 0,
    levelUpOptions: [],
  };
  applyLevel(state, level, createHero(level.spawn, weapon));
  if (levelNumber === 2) advanceLevel(state);
  return state;
}

export function resetState(state, seed = 1, levelNumber = 1, excludedWeapon = null, difficulty = DEFAULT_DIFFICULTY) {
  Object.assign(state, createState(seed, levelNumber, excludedWeapon, difficulty));
}
