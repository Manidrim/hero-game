import { CHEST } from "../config/balance.js";
import { WEAPON_MAX_LEVEL } from "../config/weapons.js";
import { center, overlaps } from "../math/geometry.js";

function openChest(state, chest) {
  const hero = state.hero;
  const previousLevel = hero.weaponLevel;
  chest.opened = true;
  chest.guarded = false;
  state.chestsOpened += 1;
  hero.weaponLevel = Math.min(WEAPON_MAX_LEVEL, hero.weaponLevel + 1);
  hero.hp = Math.min(hero.maxHp, hero.hp + CHEST.heal);
  hero.shield = hero.maxShield;
  hero.shieldDelay = 0;
  state.message = hero.weaponLevel > previousLevel
    ? `Arme niv. ${hero.weaponLevel} : +50 % dégâts de base, +8 % portée, recharge réduite !`
    : `Arme déjà au niveau ${WEAPON_MAX_LEVEL} maximum : vie et bouclier restaurés !`;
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
