import { SPELLS } from "../config/spells.js";
import { chooseLevelUp } from "../domain/level-up.js";

export function optionText(option) {
  if (option.kind === "heal") {
    return { title: "❤️ Soin complet", description: "Restaure toute ta vie et ton bouclier." };
  }
  const definition = SPELLS[option.spellId];
  const stats = definition.levels[option.level - 1];
  const action = option.kind === "new" ? "Nouveau sort" : "Amélioration";
  const details = definition.kind === "orbit"
    ? `Actif en continu · ${stats.damage} dégâts par contact.`
    : `${stats.damage} dégâts · ${stats.cooldown} s de recharge.`;
  return {
    title: `${definition.icon} ${definition.name} · ${action} niv. ${option.level}`,
    description: `${definition.description} ${details}`,
  };
}

function createOptionButton(state, option, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "level-up-option";
  const text = optionText(option);
  const title = document.createElement("strong");
  title.textContent = text.title;
  const description = document.createElement("span");
  description.textContent = text.description;
  button.append(title, description);
  button.addEventListener("click", () => chooseLevelUp(state, index));
  return button;
}

export function syncLevelUpOptions(el, state) {
  const signature = JSON.stringify(state.levelUpOptions);
  if (el.levelUpChoice.dataset.signature === signature) return;
  el.levelUpChoice.dataset.signature = signature;
  el.levelUpChoice.replaceChildren();
  state.levelUpOptions.forEach((option, index) => {
    el.levelUpChoice.append(createOptionButton(state, option, index));
  });
}
