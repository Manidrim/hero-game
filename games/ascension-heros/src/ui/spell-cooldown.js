import { SPELLS } from "../config/spells.js";

function formatCooldown(value) {
  return `${Number(value.toFixed(1)).toString().replace(".", ",")} s`;
}

function keyLabel(definition, index) {
  return definition.kind === "orbit" ? "AUTO" : index === 0 ? "K" : "L";
}

export function syncSpellCooldown(picto, spell, index) {
  const definition = SPELLS[spell.id];
  const stats = definition.levels[spell.level - 1];
  const cooldown = picto.querySelector(".spell-picto-cooldown");
  if (definition.kind === "orbit") {
    picto.style.setProperty("--cooldown-angle", "360deg");
    picto.classList.toggle("cooling", false);
    picto.classList.toggle("orbiting", true);
    picto.title = `AUTO · ${definition.name} · niv. ${spell.level} · ` +
      `Actif en continu · ${stats.damage} dégâts par contact`;
    cooldown.classList.toggle("hidden", true);
    cooldown.textContent = "";
    return;
  }
  const remaining = Math.max(0, spell.cooldown);
  const cooling = remaining > 0;
  const ratio = Math.min(1, remaining / stats.cooldown);
  const label = formatCooldown(remaining);
  const status = cooling ? `Disponible dans ${label}` : "Prêt à lancer";
  picto.style.setProperty("--cooldown-angle", `${ratio * 360}deg`);
  picto.classList.toggle("cooling", cooling);
  picto.classList.toggle("orbiting", false);
  picto.title = `${keyLabel(definition, index)} · ${definition.name} · niv. ${spell.level} · ` +
    `${status} · ${stats.damage} dégâts · cooldown ${stats.cooldown} s`;
  cooldown.classList.toggle("hidden", !cooling);
  cooldown.textContent = cooling ? label : "";
}
