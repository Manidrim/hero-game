import { formatTime } from "../../../dernier-debout/src/ui/hud.js";

export function syncOverlay(el, state) {
  if (state.gameOver) {
    el.overlay.classList.remove("hidden");
    el.overlayTitle.textContent = "💀 Tu es tombé…";
    el.overlayText.textContent = `${formatTime(state.time)} — ${distance(state)} — niveau ${state.hero.level} — ${state.hero.kills} éliminations.`;
    el.overlayBtn.textContent = "Rejouer";
    return;
  }
  if (state.time === 0 && !state.started) {
    el.overlay.classList.remove("hidden");
    el.overlayTitle.textContent = "Hero Rush";
    el.overlayText.textContent = "Course avec Q/D ou ←/→, saute avec Espace, W, Z ou ↑. Tes armes attaquent seules : survis et avance le plus loin possible !";
    el.overlayBtn.textContent = "Jouer";
    return;
  }
  el.overlay.classList.add("hidden");
}

function distance(state) {
  return `${Math.floor(state.maxDistance / 10)} m parcourus`;
}
