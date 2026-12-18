import { EMPTY_CAST_COOLDOWN, SPELLS } from "../config/spells.js";
import { castBoomerang, updateBoomerangs } from "./spell-boomerang.js";
import { castChain } from "./spell-chain.js";
import { castNova } from "./spell-nova.js";
import { updateOrbits } from "./spell-orbit.js";

function castSpell(state, spell) {
  const definition = SPELLS[spell.id];
  const stats = definition.levels[spell.level - 1];
  if (definition.kind === "nova") return castNova(state, stats);
  if (definition.kind === "chain") return castChain(state, stats);
  if (definition.kind === "boomerang") return castBoomerang(state, stats);
  return false;
}

export function updateSpells(state, input, dt) {
  for (const spell of state.hero.spells) {
    if (SPELLS[spell.id].kind === "orbit") continue;
    spell.cooldown = Math.max(0, spell.cooldown - dt);
  }
  updateOrbits(state, dt);
  if (state.status !== "playing") return;
  updateBoomerangs(state, dt);
  if (state.status !== "playing") return;
  const requests = [input.spell1, input.spell2];
  for (let index = 0; index < requests.length; index += 1) {
    if (!requests[index]) continue;
    const spell = state.hero.spells[index];
    if (!spell || spell.cooldown > 0 || SPELLS[spell.id].kind === "orbit") continue;
    const stats = SPELLS[spell.id].levels[spell.level - 1];
    const fired = castSpell(state, spell);
    spell.cooldown = fired ? stats.cooldown : EMPTY_CAST_COOLDOWN;
    if (state.status !== "playing") return;
  }
}
