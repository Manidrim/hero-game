import { SPELLS } from "../config/spells.js";
import { syncSpellCooldown } from "./spell-cooldown.js";

function createSpellPicto(spell, index) {
  const definition = SPELLS[spell.id];
  const picto = document.createElement("div");
  picto.className = "spell-picto";
  const key = document.createElement("span");
  key.className = "spell-picto-key";
  key.textContent = definition.kind === "orbit" ? "AUTO" : index === 0 ? "K" : "L";
  const iconWrap = document.createElement("span");
  iconWrap.className = "spell-picto-icon-wrap";
  const icon = document.createElement("span");
  icon.className = "spell-picto-icon";
  icon.textContent = definition.icon;
  const cooldown = document.createElement("span");
  cooldown.className = "spell-picto-cooldown hidden";
  iconWrap.append(icon, cooldown);
  const level = document.createElement("span");
  level.className = "spell-picto-level";
  level.textContent = `Niv. ${spell.level}`;
  picto.append(key, iconWrap, level);
  return picto;
}

export function syncSpellPictos(el, hero) {
  const signature = hero.spells.map((spell) => `${spell.id}:${spell.level}`).join("|");
  if (el.spellPictos.dataset.signature !== signature) {
    el.spellPictos.dataset.signature = signature;
    el.spellPictos.replaceChildren();
    hero.spells.forEach((spell, index) => {
      el.spellPictos.append(createSpellPicto(spell, index));
    });
  }
  hero.spells.forEach((spell, index) => {
    syncSpellCooldown(el.spellPictos.children[index], spell, index);
  });
}
