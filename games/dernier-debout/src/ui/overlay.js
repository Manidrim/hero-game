import { formatTime } from "./hud.js";

function rewardText(summary) {
  if (!summary) return "";
  const record = summary.records.length ? " — 🏅 Nouveau record !" : "";
  const achievements = summary.achievements.map((item) => `${item.emoji} ${item.name}`).join(" · ");
  const unlocked = achievements ? ` — Succès : ${achievements}` : "";
  return `+${summary.totalEarned} ✦${record}${unlocked}`;
}

// Écran d'accueil / fin de partie.
export function syncOverlay(el, state) {
  if (state.gameOver) {
    el.overlay.classList.remove("hidden");
    el.startOptions.classList.add("hidden");
    el.overlayTitle.textContent = "💀 Tu es tombé…";
    el.overlayText.textContent =
      `Survécu ${formatTime(state.time)} — niveau ${state.hero.level} — ` +
      `${state.hero.kills} éliminations.`;
    el.overlayRewards.textContent = rewardText(state.runSummary);
    el.overlayBtn.textContent = "Rejouer";
    return;
  }
  if (state.time === 0 && !state.started) {
    el.overlay.classList.remove("hidden");
    el.startOptions.classList.remove("hidden");
    el.overlayTitle.textContent = "Dernier Debout";
    el.overlayText.textContent =
      "Survis à l'arène avec ZQSD / WASD / flèches. Tes armes attaquent seules ; " +
      "choisis 1 carte parmi 3 à chaque niveau.";
    el.overlayRewards.textContent = "";
    el.overlayBtn.textContent = "Jouer";
    return;
  }
  el.startOptions.classList.add("hidden");
  el.overlay.classList.add("hidden");
}
