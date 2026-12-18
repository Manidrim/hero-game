import { EMPTY_CAST_COOLDOWN, SPELLS } from "../config/spells.js";
import { castChain } from "./spell-chain.js";
import { castMeteors, updateMeteors } from "./spell-meteors.js";
import { castNova } from "./spell-nova.js";

function castSpell(state, spell) {
  const stats = SPELLS[spell.id].levels[spell.level - 1];
  if (spell.id === "nova") return castNova(state, stats);
  if (spell.id === "eclair") return castChain(state, stats);
  if (spell.id === "meteores") return castMeteors(state, stats);
  return false;
}

export function updateSpells(state, input, dt) {
  for (const spell of state.hero.spells) {
    spell.cooldown = Math.max(0, spell.cooldown - dt);
  }
  updateMeteors(state, dt);
  if (state.status !== "playing") return;
  const requests = [input.spell1, input.spell2];
  for (let index = 0; index < requests.length; index += 1) {
    if (!requests[index]) continue;
    const spell = state.hero.spells[index];
    if (!spell || spell.cooldown > 0) continue;
    const stats = SPELLS[spell.id].levels[spell.level - 1];
    const fired = castSpell(state, spell);
    spell.cooldown = fired ? stats.cooldown : EMPTY_CAST_COOLDOWN;
    if (state.status !== "playing") return;
  }
}
