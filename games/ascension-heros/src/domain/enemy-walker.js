import { PHYSICS } from "../config/world.js";
import { clamp, center } from "../math/geometry.js";
import { enemySpeed } from "./enemy-factory.js";
import { moveBody } from "./physics.js";
import { canSeeHero } from "./visibility.js";

export function updateWalker(state, enemy, dt) {
  const previousX = enemy.x;
  const chasing = canSeeHero(state, enemy);
  const heroPosition = center(state.hero);
  const enemyPosition = center(enemy);
  const dx = heroPosition.x - enemyPosition.x;
  if (chasing) {
    enemy.direction = Math.sign(dx) || enemy.direction;
  } else {
    if (enemy.x <= enemy.minX) enemy.direction = 1;
    if (enemy.x + enemy.w >= enemy.maxX) enemy.direction = -1;
  }
  enemy.vx = enemy.direction * enemySpeed(state, enemy);
  enemy.vy = Math.min(PHYSICS.maxFallSpeed, enemy.vy + PHYSICS.gravity * dt);
  moveBody(state, enemy, dt);
  if (!chasing && previousX >= enemy.minX && previousX + enemy.w <= enemy.maxX) {
    enemy.x = clamp(enemy.x, enemy.minX, enemy.maxX - enemy.w);
  } else {
    enemy.x = clamp(enemy.x, 0, state.bounds.width - enemy.w);
  }
}
