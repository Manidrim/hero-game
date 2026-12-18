import { ENEMY_COLLISION_TIME } from "../config/enemies.js";
import { clamp, center, overlaps } from "../math/geometry.js";
import { enemySpeed } from "./enemy-factory.js";
import { canSeeHero } from "./visibility.js";

function collision(state, enemy) {
  return state.enemies.find((other) => other !== enemy && !other.dead && overlaps(enemy, other));
}

function avoidCollision(state, enemy, other, previousX, previousY) {
  enemy.x = previousX;
  enemy.y = previousY;
  if (overlaps(enemy, other)) {
    const above = other.y - enemy.h - 1;
    const below = other.y + other.h + 1;
    enemy.y = Math.abs(above - previousY) < Math.abs(below - previousY) ? above : below;
    enemy.y = clamp(enemy.y, 0, state.bounds.height - enemy.h);
  }
  enemy.direction *= -1;
  enemy.collisionTimer = ENEMY_COLLISION_TIME;
}

export function updateFlyer(state, enemy, dt) {
  const previousX = enemy.x;
  const previousY = enemy.y;
  enemy.collisionTimer = Math.max(0, (enemy.collisionTimer ?? 0) - dt);
  const chasing = enemy.collisionTimer <= 0 && canSeeHero(state, enemy);
  const heroPosition = center(state.hero);
  const enemyPosition = center(enemy);
  const dx = heroPosition.x - enemyPosition.x;
  const dy = heroPosition.y - enemyPosition.y;
  const speed = enemySpeed(state, enemy);
  if (chasing) {
    const distance = Math.hypot(dx, dy);
    enemy.direction = Math.sign(dx) || enemy.direction;
    if (distance > 0) {
      enemy.x += dx / distance * speed * dt;
      enemy.y += dy / distance * speed * dt;
    }
  } else {
    if (enemy.x <= enemy.minX) enemy.direction = 1;
    if (enemy.x + enemy.w >= enemy.maxX) enemy.direction = -1;
    enemy.x += enemy.direction * speed * dt * 0.45;
    const patrolY = enemy.baseY + Math.sin(state.time * 3 + enemy.phase) * 26;
    enemy.y += (patrolY - enemy.y) * Math.min(1, dt * 4);
  }
  if (!chasing && previousX >= enemy.minX && previousX + enemy.w <= enemy.maxX) {
    enemy.x = clamp(enemy.x, enemy.minX, enemy.maxX - enemy.w);
  } else {
    enemy.x = clamp(enemy.x, 0, state.bounds.width - enemy.w);
  }
  enemy.y = clamp(enemy.y, 0, state.bounds.height - enemy.h);
  const other = collision(state, enemy);
  if (other) avoidCollision(state, enemy, other, previousX, previousY);
}
