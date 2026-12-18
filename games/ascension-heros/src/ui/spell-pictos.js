import { SPELLS } from "../config/spells.js";

function createSpellPicto(spell, index) {
  const definition = SPELLS[spell.id];
  const stats = definition.levels[spell.level - 1];
  const keyLabel = index === 0 ? "K" : "L";
  const picto = document.createElement("div");
  picto.className = "spell-picto";
  picto.title = `${keyLabel} · ${definition.name} · niv. ${spell.level} · ` +
    `${stats.damage} dégâts · ${stats.cooldown} s de recharge`;
  const key = document.createElement("span");
  key.className = "spell-picto-key";
  key.textContent = keyLabel;
  const icon = document.createElement("span");
  icon.className = "spell-picto-icon";
  icon.textContent = definition.icon;
  const level = document.createElement("span");
  level.className = "spell-picto-level";
  level.textContent = `Niv. ${spell.level}`;
  picto.append(key, icon, level);
  return picto;
}

export function syncSpellPictos(el, hero) {
  const signature = hero.spells.map((spell) => `${spell.id}:${spell.level}`).join("|");
  if (el.spellPictos.dataset.signature === signature) return;
  el.spellPictos.dataset.signature = signature;
  el.spellPictos.replaceChildren();
  hero.spells.forEach((spell, index) => {
    el.spellPictos.append(createSpellPicto(spell, index));
  });
}
