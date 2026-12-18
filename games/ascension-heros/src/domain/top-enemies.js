import { ENEMIES, ENEMY_ATTACK_COOLDOWN } from "../config/enemies.js";
import { center, overlaps } from "../math/geometry.js";
import { damageHero } from "./damage.js";
import { enemySpeed } from "./enemy-factory.js";
import { moveTopBody } from "./top-physics.js";

function moveEnemy(state, enemy, dt) {
  const definition = ENEMIES[enemy.type];
  const hero = center(state.hero);
  const position = center(enemy);
  const dx = hero.x - position.x;
  const dy = hero.y - position.y;
  const distance = Math.hypot(dx, dy);
  const speed = enemySpeed(state, enemy);
  if (distance < definition.aggro && distance > 0) {
    enemy.vx = dx / distance * speed;
    enemy.vy = dy / distance * speed;
  } else {
    enemy.vx = enemy.direction * speed * 0.35;
    enemy.vy = 0;
  }
  moveTopBody(state, enemy, dt);
  if (enemy.vx === 0 && distance >= definition.aggro) enemy.direction *= -1;
}

export function updateTopEnemies(state, dt) {
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
    moveEnemy(state, enemy, dt);
    if (enemy.attackCooldown > 0 || !overlaps(enemy, state.hero)) continue;
    if (damageHero(state, ENEMIES[enemy.type].damage)) {
      enemy.attackCooldown = ENEMY_ATTACK_COOLDOWN;
    }
  }
  state.enemies = state.enemies.filter((enemy) => !enemy.dead);
}
