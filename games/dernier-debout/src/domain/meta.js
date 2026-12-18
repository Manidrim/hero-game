import { createProgression, normalizeProgression } from "../../../shared/domain/progression.js";
import { loadProgression, saveProgression } from "../../../shared/domain/persistence.js";
import { DEFAULT_HERO, heroById } from "../config/heroes.js";
import { DEFAULT_DIFFICULTY, difficultyById } from "../config/difficulties.js";
import { META_KEY } from "../config/progression.js";
import { WEAPON_ORDER } from "../config/weapons.js";
import {
  canChooseStartingWeapon, isDifficultyUnlocked, isHeroUnlocked,
} from "./unlocks.js";

export function createMeta() {
  return normalizeMeta(createProgression());
}

export function normalizeMeta(value) {
  const meta = normalizeProgression(value);
  const selection = meta.selection;
  const hero = heroById(selection.hero);
  const difficulty = difficultyById(selection.difficulty);
  meta.selection = {
    hero: isHeroUnlocked(meta, hero.id) ? hero.id : DEFAULT_HERO.id,
    startingWeapon: canChooseStartingWeapon(meta) && WEAPON_ORDER.includes(selection.startingWeapon)
      ? selection.startingWeapon : null,
    difficulty: isDifficultyUnlocked(meta, difficulty.id) ? difficulty.id : DEFAULT_DIFFICULTY.id,
  };
  return meta;
}

export function loadMeta(storage) {
  return normalizeMeta(loadProgression(META_KEY, storage));
}

export function saveMeta(meta, storage) {
  return saveProgression(META_KEY, meta, storage);
}

export function wipeMeta(storage) {
  const fresh = createMeta();
  saveMeta(fresh, storage);
  return fresh;
}
