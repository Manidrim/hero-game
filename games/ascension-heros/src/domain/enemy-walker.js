import { ENEMIES } from "../config/enemies.js";
import { PHYSICS } from "../config/world.js";
import { center } from "../math/geometry.js";
import { enemySpeed } from "./enemy-factory.js";
import { moveBody } from "./physics.js";

export function updateWalker(state, enemy, dt) {
  const definition = ENEMIES[enemy.type];
  const heroPosition = center(state.hero);
  const enemyPosition = center(enemy);
  const dx = heroPosition.x - enemyPosition.x;
  const dy = heroPosition.y - enemyPosition.y;
  if (Math.abs(dx) < definition.aggro && Math.abs(dy) < 110) {
    enemy.direction = Math.sign(dx) || enemy.direction;
  }
  if (enemy.x <= enemy.minX) enemy.direction = 1;
  if (enemy.x + enemy.w >= enemy.maxX) enemy.direction = -1;
  enemy.vx = enemy.direction * enemySpeed(state, enemy);
  enemy.vy = Math.min(PHYSICS.maxFallSpeed, enemy.vy + PHYSICS.gravity * dt);
  moveBody(state, enemy, dt);
  enemy.x = Math.max(enemy.minX, Math.min(enemy.x, enemy.maxX - enemy.w));
}
