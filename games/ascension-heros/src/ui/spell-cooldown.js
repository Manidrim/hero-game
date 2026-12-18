import { ORBIT_TURNS, SPELLS } from "../config/spells.js";
import { spellDamage } from "../domain/spell-stats.js";

function formatCooldown(value) {
  return `${Number(value.toFixed(1)).toString().replace(".", ",")} s`;
}

export function syncSpellCooldown(picto, spell, index) {
  const definition = SPELLS[spell.id];
  const stats = definition.levels[spell.level - 1];
  const cooldown = picto.querySelector(".spell-picto-cooldown");
  const remaining = Math.max(0, spell.cooldown);
  const cooling = remaining > 0;
  const ratio = Math.min(1, remaining / stats.cooldown);
  const label = formatCooldown(remaining);
  const status = cooling ? `Disponible dans ${label}` : "Prêt à lancer";
  const turns = definition.kind === "orbit" ? ` · ${ORBIT_TURNS} tours` : "";
  picto.style.setProperty("--cooldown-angle", `${ratio * 360}deg`);
  picto.classList.toggle("cooling", cooling);
  picto.title = `${index === 0 ? "K" : "L"} · ${definition.name} · niv. ${spell.level} · ` +
    `${status}${turns} · ${spellDamage(stats)} dégâts · cooldown ${stats.cooldown} s`;
  cooldown.classList.toggle("hidden", !cooling);
  cooldown.textContent = cooling ? label : "";
}
