import { HERO } from "../config/balance.js";
import { xpForLevel } from "../config/progression.js";

export function createHero(spawn, weapon) {
  return {
    x: spawn.x,
    y: spawn.y,
    w: HERO.width,
    h: HERO.height,
    vx: 0,
    vy: 0,
    facing: 1,
    aimX: 1,
    aimY: 0,
    hp: HERO.maxHp,
    maxHp: HERO.maxHp,
    shield: HERO.maxShield,
    maxShield: HERO.maxShield,
    shieldDelay: 0,
    invulnerability: 0,
    weapon,
    weaponLevel: 1,
    attackCooldown: 0,
    grounded: false,
    groundId: null,
    coyote: 0,
    jumpBuffer: 0,
    dropTimer: 0,
    kills: 0,
    playerLevel: 1,
    xp: 0,
    xpNext: xpForLevel(1),
    spells: [],
  };
}
