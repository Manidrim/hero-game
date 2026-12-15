import { XP_BASE, XP_GROWTH } from "../config/balance.js";
import { buildOffers } from "./cards.js";

// XP requise pour passer du niveau `level` au suivant.
export function xpForLevel(level) {
  return Math.round(XP_BASE * Math.pow(level, XP_GROWTH));
}

// Ajoute de l'XP au héros (bonus de gain inclus). Chaque niveau atteint
// déclenche une mise en pause et la proposition de cartes.
export function addXp(state, amount) {
  const hero = state.hero;
  hero.xp += amount * hero.stats.xpMult;
  while (hero.xp >= hero.xpNext) {
    hero.xp -= hero.xpNext;
    hero.level++;
    hero.xpNext = xpForLevel(hero.level);
    state.pendingLevels++;
  }
  if (state.pendingLevels > 0 && !state.paused && !state.gameOver) {
    state.paused = true;
    state.offers = buildOffers(state);
  }
}
