import { ENEMY_TYPES } from "../config/enemies.js";

// Inflige des dégâts à un ennemi ; à sa mort, il lâche des gemmes d'XP.
export function damageEnemy(state, enemy, rawDmg) {
  if (enemy.dead) return false;
  const dmg = rawDmg * state.hero.stats.damageMult;
  enemy.hp -= dmg;
  if (enemy.hp <= 0) {
    enemy.dead = true;
    state.hero.kills++;
    dropGems(state, enemy);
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
