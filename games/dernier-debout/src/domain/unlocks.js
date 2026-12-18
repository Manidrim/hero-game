import { hasUnlock } from "../../../shared/domain/progression.js";
import { purchaseUnlock } from "../../../shared/domain/progression-actions.js";
import { HEROES, heroById } from "../config/heroes.js";
import { DIFFICULTIES, difficultyById } from "../config/difficulties.js";
import { STARTING_WEAPON_UNLOCK } from "../config/progression.js";
import { WEAPON_ORDER } from "../config/weapons.js";

export function isHeroUnlocked(meta, id) {
  const hero = heroById(id);
  return !hero.unlockId || hasUnlock(meta, hero.unlockId);
}

export function isDifficultyUnlocked(meta, id) {
  const difficulty = difficultyById(id);
  return !difficulty.unlockId || hasUnlock(meta, difficulty.unlockId);
}

export function canChooseStartingWeapon(meta) {
  return hasUnlock(meta, STARTING_WEAPON_UNLOCK.id);
}

export function selectHero(meta, id) {
  if (!HEROES.some((hero) => hero.id === id) || !isHeroUnlocked(meta, id)) return false;
  meta.selection.hero = id;
  return true;
}

export function selectDifficulty(meta, id) {
  if (!DIFFICULTIES.some((item) => item.id === id) || !isDifficultyUnlocked(meta, id)) return false;
  meta.selection.difficulty = id;
  return true;
}

export function selectStartingWeapon(meta, id) {
  if (!canChooseStartingWeapon(meta)) return false;
  if (id !== null && !WEAPON_ORDER.includes(id)) return false;
  meta.selection.startingWeapon = id;
  return true;
}

export function buyUnlock(meta, definition) {
  return purchaseUnlock(meta, definition);
}
