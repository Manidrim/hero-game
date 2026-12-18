import { ENEMIES } from "../config/enemies.js";
import { SLOW_MULTIPLIER } from "../config/spells.js";

export function createEnemy(spawn, id, index, platforms) {
  const definition = ENEMIES[spawn.type];
  const platform = platforms.find((item) => item.id === spawn.platformId);
  const y = platform ? platform.y - definition.height : spawn.y;
  return {
    id,
    type: spawn.type,
    x: spawn.x,
    y,
    baseY: spawn.baseY ?? y,
    w: definition.width,
    h: definition.height,
    hp: definition.hp,
    maxHp: definition.hp,
    vx: 0,
    vy: 0,
    direction: spawn.direction,
    minX: spawn.minX,
    maxX: spawn.maxX,
    phase: index * 0.73,
    attackCooldown: 0,
    slowUntil: 0,
    orbitCooldown: 0,
    collisionTimer: 0,
    dead: false,
  };
}

export function enemySpeed(state, enemy) {
  const slowed = state.time < (enemy.slowUntil ?? 0);
  return ENEMIES[enemy.type].speed * (slowed ? SLOW_MULTIPLIER : 1);
}
