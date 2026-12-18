import {
  ENEMY_TYPES, ELITE_MULT,
} from "../../../dernier-debout/src/config/enemies.js";
import { spawnBurst } from "../../../dernier-debout/src/domain/particles.js";
import { WORLD_WIDTH } from "../config/world.js";
import { surfaceAt } from "./platforms.js";

export function spawnEnemy(state, type, x, elite = false) {
  const base = ENEMY_TYPES[type];
  const mult = elite ? ELITE_MULT : { hp: 1, dmg: 1, xp: 1, radius: 1 };
  const radius = base.radius * mult.radius;
  const clampedX = Math.max(radius, Math.min(x, WORLD_WIDTH - radius));
  const enemy = {
    id: state.nextId++,
    type,
    x: clampedX,
    y: surfaceAt(clampedX, state.platforms) - radius,
    vy: 0,
    onGround: true,
    jumpCd: 0,
    hp: base.hp * mult.hp,
    maxHp: base.hp * mult.hp,
    speed: base.speed,
    dmg: base.dmg * mult.dmg,
    xp: base.xp * mult.xp,
    radius,
    elite,
    touchCd: 0,
    orbitCd: 0,
    slowUntil: 0,
    dead: false,
  };
  state.enemies.push(enemy);
  spawnBurst(state, enemy.x, enemy.y, {
    count: elite ? 18 : 8,
    speed: elite ? 150 : 80,
    color: elite ? "#ff6b6b" : base.color,
    size: elite ? 4 : 2.5,
    ttl: 0.5,
  });
  return enemy;
}
