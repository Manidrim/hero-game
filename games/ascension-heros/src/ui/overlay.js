import { WEAPONS } from "../config/weapons.js";
import { formatTime } from "./hud.js";

export function syncOverlay(el, state) {
  if (state.status === "playing") {
    el.overlay.classList.add("hidden");
    return;
  }
  el.overlay.classList.remove("hidden");
  if (state.status === "ready") {
    const weapon = WEAPONS[state.hero.weapon];
    el.overlayTitle.textContent = "L’Ascension du Héros";
    el.overlayText.textContent = `Arme tirée au sort : ${weapon.icon} ${weapon.name}. ` +
      "Q/D pour marcher, Z pour sauter, S pour descendre et Espace pour attaquer. " +
      "Vaincs les gardes, ouvre les 3 coffres puis atteint le portail au sommet.";
    el.overlayBtn.textContent = "Commencer l’ascension";
    return;
  }
  const won = state.status === "won";
  el.overlayTitle.textContent = won ? "🏆 Ascension réussie !" : "💀 Tu es tombé…";
  el.overlayText.textContent = `Temps : ${formatTime(state.time)} · Coffres : ` +
    `${state.chestsOpened}/3 · Ennemis vaincus : ${state.hero.kills}.`;
  el.overlayBtn.textContent = "Rejouer avec une nouvelle arme";
}
