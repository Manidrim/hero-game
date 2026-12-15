import { formatTime } from "./hud.js";

// Écran d'accueil / fin de partie.
export function syncOverlay(el, state) {
  if (state.gameOver) {
    el.overlay.classList.remove("hidden");
    el.overlayTitle.textContent = "💀 Tu es tombé…";
    el.overlayText.textContent =
      `Survécu ${formatTime(state.time)} — niveau ${state.hero.level} — ` +
      `${state.hero.kills} éliminations.`;
    el.overlayBtn.textContent = "Rejouer";
    return;
  }
  if (state.time === 0 && !state.started) {
    el.overlay.classList.remove("hidden");
    el.overlayTitle.textContent = "Dernier Debout";
    el.overlayText.textContent =
      "Survis à l'arène vue du dessus. Bouge avec ZQSD / WASD / flèches, " +
      "tes armes attaquent seules. Monte de niveau et choisis 1 carte parmi 3.";
    el.overlayBtn.textContent = "Jouer";
    return;
  }
  el.overlay.classList.add("hidden");
}
