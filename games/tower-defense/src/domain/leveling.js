import { addFloater } from "./floaters.js";
import { HERO_XP_GROWTH } from "../config/balance.js";

// Crédite de l'XP au héros et gère les montées de niveau successives.
export function grantXp(state, amount) {
  const h = state.hero;
  h.xp += amount;
  while (h.xp >= h.xpNext) {
    h.xp -= h.xpNext;
    levelUp(state);
  }
}

function levelUp(state) {
  const h = state.hero;
  h.level++;
  h.xpNext = Math.round(h.xpNext * HERO_XP_GROWTH);
  h.maxHp += 20;
  h.hp = h.maxHp;
  h.damage += 5;
  h.range += 6;
  h.weaponPoints++; // un point à donner en niveau à une arme
  addFloater(state, h.x, h.y - 20, "NIVEAU " + h.level + " · +1 point d'arme", "#63e6be");
}
