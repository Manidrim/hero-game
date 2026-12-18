import { MAX_SPELL_LEVEL, MAX_SPELLS } from "../config/spells.js";
import { formatTime } from "./hud.js";
import { syncLevelUpOptions } from "./level-up-overlay.js";

export function syncOverlay(el, state) {
  if (state.status === "playing") {
    el.overlay.classList.add("hidden");
    el.levelUpChoice.classList.add("hidden");
    return;
  }
  el.overlay.classList.remove("hidden");
  if (state.status === "ready") {
    el.overlayTitle.textContent = "Choisis ta difficulté";
    el.overlayText.textContent = "Facile ×1, Normal ×3 ou Difficile ×6 : " +
      "ta partie commencera directement au niveau 1. " +
      "Les menus du haut restent disponibles pour les tests de level design.";
    el.difficultyChoice.classList.remove("hidden");
    el.levelUpChoice.classList.add("hidden");
    el.overlayBtn.classList.add("hidden");
    return;
  }
  el.difficultyChoice.classList.add("hidden");
  if (state.status === "levelup") {
    el.overlayTitle.textContent = `⭐ Niveau ${state.hero.playerLevel} atteint !`;
    el.overlayText.textContent = "Choisis un nouveau sort ou une amélioration. " +
      `Tu peux équiper ${MAX_SPELLS} sorts et les porter jusqu’au niveau ${MAX_SPELL_LEVEL}.`;
    el.overlayBtn.classList.add("hidden");
    el.levelUpChoice.classList.remove("hidden");
    syncLevelUpOptions(el, state);
    return;
  }
  el.levelUpChoice.classList.add("hidden");
  el.overlayBtn.classList.remove("hidden");
  const won = state.status === "won";
  el.overlayTitle.textContent = won ? "🏆 Labyrinthe terminé !" : "💀 Tu es tombé…";
  el.overlayText.textContent = `Temps : ${formatTime(state.time)} · Coffres du niveau : ` +
    `${state.chestsOpened}/3 · Ennemis vaincus : ${state.hero.kills}.`;
  el.overlayBtn.textContent = "Rejouer le niveau 1 avec un nouveau labyrinthe";
}
