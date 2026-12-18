import { saveMeta } from "../domain/meta.js";
import { selectDifficulty, selectHero, selectStartingWeapon } from "../domain/unlocks.js";
import { closeProgression, openProgression } from "../ui/progression.js";
import { syncStartMenu } from "../ui/start-menu.js";

export function bindProgressionControls(el, state) {
  function persistSelection() {
    saveMeta(state.meta);
    syncStartMenu(el, state);
  }

  el.heroSelect.addEventListener("change", () => {
    if (selectHero(state.meta, el.heroSelect.value)) persistSelection();
    else syncStartMenu(el, state);
  });
  el.weaponSelect.addEventListener("change", () => {
    if (selectStartingWeapon(state.meta, el.weaponSelect.value || null)) persistSelection();
    else syncStartMenu(el, state);
  });
  el.difficultySelect.addEventListener("change", () => {
    if (selectDifficulty(state.meta, el.difficultySelect.value)) persistSelection();
    else syncStartMenu(el, state);
  });
  el.progressionBtn.addEventListener("click", () => {
    openProgression(el, state, () => syncStartMenu(el, state));
  });
  el.progressionClose.addEventListener("click", () => closeProgression(el));
}
