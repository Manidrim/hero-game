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
    const controls = state.mode === "top" ? "Z/Q/S/D pour te déplacer" : "Q/D, Z et S pour les plateformes";
    el.overlayTitle.textContent = "L’Ascension du Héros — 2 labyrinthes";
    el.overlayText.textContent = `Arme tirée au sort : ${weapon.icon} ${weapon.name}. ` +
      `${controls}, Espace pour attaquer. Ouvre les 3 coffres puis rejoins le portail. ` +
      "Choisis directement un niveau avec les boutons du haut, ou enchaîne-les depuis le niveau 1. " +
      "L’arme change à chaque nouvelle partie. Choisis ta difficulté en haut : un boss garde chaque portail.";
    el.overlayBtn.textContent = `Commencer le niveau ${state.levelNumber}`;
    return;
  }
  const won = state.status === "won";
  el.overlayTitle.textContent = won ? "🏆 Labyrinthe terminé !" : "💀 Tu es tombé…";
  el.overlayText.textContent = `Temps : ${formatTime(state.time)} · Coffres du niveau : ` +
    `${state.chestsOpened}/3 · Ennemis vaincus : ${state.hero.kills}.`;
  el.overlayBtn.textContent = "Rejouer le niveau 1 avec un nouveau labyrinthe";
}
