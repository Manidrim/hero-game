import { ENEMIES } from "../config/enemies.js";
import { center } from "../math/geometry.js";
import { enemySpeed } from "./enemy-factory.js";

export function updateFlyer(state, enemy, dt) {
  const definition = ENEMIES[enemy.type];
  const heroPosition = center(state.hero);
  const enemyPosition = center(enemy);
  const dx = heroPosition.x - enemyPosition.x;
  const dy = heroPosition.y - enemyPosition.y;
  const aggro = Math.hypot(dx, dy) < definition.aggro;
  if (aggro) enemy.direction = Math.sign(dx) || enemy.direction;
  if (enemy.x <= enemy.minX) enemy.direction = 1;
  if (enemy.x + enemy.w >= enemy.maxX) enemy.direction = -1;
  enemy.x += enemy.direction * enemySpeed(state, enemy) * dt * (aggro ? 1 : 0.45);
  enemy.x = Math.max(enemy.minX, Math.min(enemy.x, enemy.maxX - enemy.w));
  enemy.y = enemy.baseY + Math.sin(state.time * 3 + enemy.phase) * 26;
}
