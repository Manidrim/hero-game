import { overlaps } from "../math/geometry.js";

export function updateExit(state) {
  if (!overlaps(state.hero, state.exit)) return;
  if (state.chestsOpened === state.chests.length) {
    state.status = "won";
    return;
  }
  if (state.messageTimer <= 0) {
    state.message = `Le portail est scellé : ${state.chests.length - state.chestsOpened} coffre(s) restant(s).`;
    state.messageTimer = 2;
  }
}
