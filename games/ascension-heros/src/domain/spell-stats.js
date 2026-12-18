import { SPELL_DAMAGE_MULTIPLIER } from "../config/spells.js";

export function spellDamage(stats) {
  return stats.damage * SPELL_DAMAGE_MULTIPLIER;
}
