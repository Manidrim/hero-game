import { HERO_BASE } from "../../../dernier-debout/src/config/balance.js";
import { xpForLevel } from "../../../dernier-debout/src/domain/leveling.js";
import { GROUND_Y, HERO_RADIUS, START_X } from "../config/world.js";

export function createHero(startWeapon) {
  return {
    x: START_X,
    y: GROUND_Y - HERO_RADIUS,
    radius: HERO_RADIUS,
    vy: 0,
    onGround: true,
    level: 1,
    xp: 0,
    xpNext: xpForLevel(1),
    hp: HERO_BASE.maxHp,
    maxHp: HERO_BASE.maxHp,
    kills: 0,
    weapons: { [startWeapon]: { level: 1 } },
    passives: {},
    stats: { ...HERO_BASE },
  };
}
