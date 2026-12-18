import { ACHIEVEMENTS } from "../config/achievements.js";
import { UNLOCK_DEFINITIONS } from "../config/unlocks.js";
import { saveMeta, wipeMeta } from "../domain/meta.js";
import { buyUnlock } from "../domain/unlocks.js";
import { formatTime } from "./hud.js";

function achievementRows(meta) {
  return ACHIEVEMENTS.map((achievement) => {
    const done = meta.achievements.includes(achievement.id);
    return `<li><span>${done ? "✅" : "🔒"} ${achievement.emoji} <strong>${achievement.name}</strong><small>${achievement.description}</small></span><span>+${achievement.reward} ✦</span></li>`;
  }).join("");
}

function unlockRows(meta) {
  return UNLOCK_DEFINITIONS.map((definition) => {
    const owned = meta.unlocked.includes(definition.id);
    const disabled = owned || meta.currency < definition.cost ? "disabled" : "";
    const label = owned ? "Débloqué" : `${definition.cost} ✦`;
    return `<li><span>${definition.emoji} <strong>${definition.name}</strong><small>${definition.description}</small></span><button data-unlock="${definition.id}" ${disabled}>${label}</button></li>`;
  }).join("");
}

export function renderProgression(el, state, onChange = () => {}) {
  const meta = state.meta;
  el.progressionContent.innerHTML = `
    <p class="progression-currency">✦ ${meta.currency} éclats</p>
    <section class="progression-section"><h3>Records</h3><p>
      Meilleur temps : <strong>${formatTime(meta.best.time || 0)}</strong><br>
      Meilleur niveau : <strong>${meta.best.level || 0}</strong><br>
      Parties : ${meta.stats.runs || 0} — Éliminations : ${meta.stats.kills || 0}
    </p></section>
    <section class="progression-section"><h3>Déblocages</h3><ul class="progression-list">${unlockRows(meta)}</ul></section>
    <section class="progression-section"><h3>Succès</h3><ul class="progression-list">${achievementRows(meta)}</ul></section>
    <button class="ghost danger" data-wipe>Réinitialiser toute la progression</button>`;
  el.progressionContent.querySelectorAll("[data-unlock]").forEach((button) => {
    button.addEventListener("click", () => {
      const definition = UNLOCK_DEFINITIONS.find((item) => item.id === button.dataset.unlock);
      if (!buyUnlock(meta, definition)) return;
      saveMeta(meta);
      onChange();
      renderProgression(el, state, onChange);
    });
  });
  el.progressionContent.querySelector("[data-wipe]").addEventListener("click", () => {
    if (!window.confirm("Effacer toute la progression de Dernier Debout ?")) return;
    state.meta = wipeMeta();
    onChange();
    renderProgression(el, state, onChange);
  });
}

export function openProgression(el, state, onChange) {
  el.progressionModal.classList.remove("hidden");
  renderProgression(el, state, onChange);
}

export function closeProgression(el) {
  el.progressionModal.classList.add("hidden");
}

export function isProgressionOpen(el) {
  return !el.progressionModal.classList.contains("hidden");
}
