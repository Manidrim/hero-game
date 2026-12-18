import { xpForLevel } from "../config/progression.js";
import { openLevelUp } from "./level-up.js";

export function gainExperience(state, amount) {
  if (amount <= 0) return;
  const hero = state.hero;
  hero.xp += amount;
  while (hero.xp >= hero.xpNext) {
    hero.xp -= hero.xpNext;
    hero.playerLevel += 1;
    hero.xpNext = xpForLevel(hero.playerLevel);
    state.pendingLevelUps += 1;
  }
  if (state.status === "playing" && state.pendingLevelUps > 0) openLevelUp(state);
}
