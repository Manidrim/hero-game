import { SPELLS } from "../config/spells.js";

function formatCooldown(value) {
  return `${Number(value.toFixed(1)).toString().replace(".", ",")} s`;
}

export function syncSpellCooldown(picto, spell, index) {
  const definition = SPELLS[spell.id];
  const stats = definition.levels[spell.level - 1];
  const remaining = Math.max(0, spell.cooldown);
  const cooling = remaining > 0;
  const ratio = Math.min(1, remaining / stats.cooldown);
  const label = formatCooldown(remaining);
  const cooldown = picto.querySelector(".spell-picto-cooldown");
  const status = cooling ? `Disponible dans ${label}` : "Prêt à lancer";
  picto.style.setProperty("--cooldown-angle", `${ratio * 360}deg`);
  picto.classList.toggle("cooling", cooling);
  picto.title = `${index === 0 ? "K" : "L"} · ${definition.name} · niv. ${spell.level} · ` +
    `${status} · ${stats.damage} dégâts · cooldown ${stats.cooldown} s`;
  cooldown.classList.toggle("hidden", !cooling);
  cooldown.textContent = cooling ? label : "";
}
