import { CHEST } from "../config/balance.js";
import { center, overlaps } from "../math/geometry.js";

function openChest(state, chest) {
  const hero = state.hero;
  chest.opened = true;
  chest.guarded = false;
  state.chestsOpened += 1;
  hero.weaponLevel += 1;
  hero.hp = Math.min(hero.maxHp, hero.hp + CHEST.heal);
  hero.shield = hero.maxShield;
  hero.shieldDelay = 0;
  state.message = `Coffre ${state.chestsOpened}/3 : arme améliorée et héros soigné !`;
  state.messageTimer = 3;
}

function hasGuards(state, chest) {
  const position = center(chest);
  return state.enemies.some((enemy) => {
    if (enemy.dead) return false;
    const enemyPosition = center(enemy);
    return Math.hypot(enemyPosition.x - position.x, enemyPosition.y - position.y) <= CHEST.guardRadius;
  });
}

export function updateChests(state) {
  for (const chest of state.chests) {
    chest.guarded = !chest.opened && chest.guardsRequired && hasGuards(state, chest);
    if (chest.opened || !overlaps(state.hero, chest)) continue;
    if (chest.guarded) {
      if (state.messageTimer <= 0) {
        state.message = "Élimine les gardes pour ouvrir ce coffre !";
        state.messageTimer = 1.5;
      }
      continue;
    }
    openChest(state, chest);
  }
}
