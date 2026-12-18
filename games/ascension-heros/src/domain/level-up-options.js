import { LEVEL_UP_OPTION_COUNT } from "../config/progression.js";
import { MAX_SPELL_LEVEL, MAX_SPELLS, SPELL_KEYS } from "../config/spells.js";
import { shuffle } from "../math/shuffle.js";

export function generateLevelUpOptions(state) {
  const hero = state.hero;
  const candidates = [];
  if (hero.spells.length < MAX_SPELLS) {
    const equipped = new Set(hero.spells.map((spell) => spell.id));
    for (const id of SPELL_KEYS) {
      if (!equipped.has(id)) candidates.push({ kind: "new", spellId: id, level: 1 });
    }
  }
  for (const spell of hero.spells) {
    if (spell.level < MAX_SPELL_LEVEL) {
      candidates.push({ kind: "upgrade", spellId: spell.id, level: spell.level + 1 });
    }
  }
  const options = shuffle(candidates, state.spellRng).slice(0, LEVEL_UP_OPTION_COUNT);
  return options.length > 0 ? options : [{ kind: "heal" }];
}
