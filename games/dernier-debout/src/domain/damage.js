import { ENEMY_TYPES } from "../config/enemies.js";
import { spawnBurst } from "./particles.js";

// Inflige des dégâts à un ennemi ; à sa mort, il lâche des gemmes d'XP.
export function damageEnemy(state, enemy, rawDmg) {
  if (enemy.dead) return false;
  const dmg = rawDmg * state.hero.stats.damageMult;
  enemy.hp -= dmg;
  if (enemy.hp <= 0) {
    enemy.dead = true;
    state.hero.kills++;
    dropGems(state, enemy);
    const color = ENEMY_TYPES[enemy.type].color;
    spawnBurst(state, enemy.x, enemy.y, {
      count: enemy.elite ? 30 : 14,
      speed: enemy.elite ? 200 : 130,
      color,
      size: enemy.elite ? 5 : 3,
      ttl: 0.7,
    });
    return true;
  }
  return false;
}

// Inflige des dégâts au héros en appliquant l'armure (minimum 1 dégât).
export function damageHero(state, rawDmg) {
  const hero = state.hero;
  hero.hp -= Math.max(1, rawDmg - hero.stats.armor);
}

// Crée les gemmes d'XP à la position de l'ennemi tué.
function dropGems(state, enemy) {
  for (let i = 0; i < enemy.xp; i++) {
    state.gems.push({
      x: enemy.x + (state.rng() - 0.5) * 24,
      y: enemy.y + (state.rng() - 0.5) * 24,
      value: 1,
    });
  }
}

// Couleur d'affichage d'un ennemi selon son type.
export function enemyColor(enemy) {
  return ENEMY_TYPES[enemy.type].color;
}
