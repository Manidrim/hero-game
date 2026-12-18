import { ENEMIES, ENEMY_ATTACK_COOLDOWN } from "../config/enemies.js";
import { overlaps } from "../math/geometry.js";
import { damageHero } from "./damage.js";
import { updateFlyer } from "./enemy-flyer.js";
import { updateWalker } from "./enemy-walker.js";

export function updateEnemies(state, dt) {
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
    if (enemy.type === "chauve-souris") updateFlyer(state, enemy, dt);
    else updateWalker(state, enemy, dt);
    if (enemy.attackCooldown > 0 || !overlaps(enemy, state.hero)) continue;
    const definition = ENEMIES[enemy.type];
    if (damageHero(state, definition.damage)) {
      enemy.attackCooldown = ENEMY_ATTACK_COOLDOWN;
    }
  }
  state.enemies = state.enemies.filter((enemy) => !enemy.dead);
}
