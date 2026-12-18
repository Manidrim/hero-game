import { overlaps } from "../math/geometry.js";
import { spawnBoss } from "./boss.js";
import { advanceLevel } from "./state.js";

export function updateExit(state) {
  if (state.pendingLevelUps > 0 || !overlaps(state.hero, state.exit)) return;
  if (state.chestsOpened < state.chests.length) {
    if (state.messageTimer <= 0) {
      state.message = `Le portail est scellé : ${state.chests.length - state.chestsOpened} coffre(s) restant(s).`;
      state.messageTimer = 2;
    }
    return;
  }
  if (!state.bossDefeated) {
    spawnBoss(state);
    return;
  }
  if (state.levelNumber === 1) advanceLevel(state);
  else state.status = "won";
}
