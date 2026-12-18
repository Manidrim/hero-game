import { MAX_SPELL_LEVEL, MAX_SPELLS } from "../config/spells.js";
import { generateLevelUpOptions } from "./level-up-options.js";

export function openLevelUp(state) {
  state.status = "levelup";
  state.levelUpOptions = generateLevelUpOptions(state);
}

function applyOption(hero, option) {
  if (option.kind === "new") {
    if (hero.spells.length >= MAX_SPELLS || hero.spells.some((spell) => spell.id === option.spellId)) {
      return false;
    }
    hero.spells.push({ id: option.spellId, level: 1, cooldown: 0 });
    return true;
  }
  if (option.kind === "upgrade") {
    const spell = hero.spells.find((item) => item.id === option.spellId);
    if (!spell || spell.level >= MAX_SPELL_LEVEL || option.level !== spell.level + 1) return false;
    spell.level += 1;
    return true;
  }
  if (option.kind === "heal") {
    hero.hp = hero.maxHp;
    hero.shield = hero.maxShield;
    return true;
  }
  return false;
}

export function chooseLevelUp(state, index) {
  if (state.status !== "levelup") return false;
  const option = state.levelUpOptions[index];
  if (!option || !applyOption(state.hero, option)) return false;
  state.pendingLevelUps -= 1;
  state.levelUpOptions = [];
  if (state.pendingLevelUps > 0) openLevelUp(state);
  else state.status = "playing";
  return true;
}
