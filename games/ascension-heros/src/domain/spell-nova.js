import { SPELL_EFFECT_DURATIONS } from "../config/spells.js";
import { center } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { spellDamage } from "./spell-stats.js";

export function castNova(state, stats) {
  const origin = center(state.hero);
  const damage = spellDamage(stats);
  let hit = false;
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    const position = center(enemy);
    if (Math.hypot(position.x - origin.x, position.y - origin.y) > stats.range) continue;
    damageEnemy(state, enemy, damage);
    enemy.slowUntil = state.time + stats.slowDuration;
    hit = true;
  }
  const ttl = SPELL_EFFECT_DURATIONS.nova;
  state.effects.push({ type: "nova", x: origin.x, y: origin.y, radius: stats.range, ttl, maxTtl: ttl });
  return hit;
}
