import { SPELL_EFFECT_DURATIONS } from "../config/spells.js";
import { center } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { spellDamage } from "./spell-stats.js";
import { nearestEnemy } from "./targeting.js";

function nearestFrom(state, from, maxDistance, hitIds) {
  let nearest = null;
  let bestDistance = maxDistance;
  for (const enemy of state.enemies) {
    if (enemy.dead || hitIds.has(enemy.id)) continue;
    const position = center(enemy);
    const distance = Math.hypot(position.x - from.x, position.y - from.y);
    if (distance >= bestDistance) continue;
    nearest = enemy;
    bestDistance = distance;
  }
  return nearest;
}

export function castChain(state, stats) {
  const origin = center(state.hero);
  let current = nearestEnemy(state, stats.range);
  if (!current) return false;
  const points = [origin];
  const hitIds = new Set();
  const damage = spellDamage(stats);
  for (let index = 0; index <= stats.chains && current; index += 1) {
    const position = center(current);
    hitIds.add(current.id);
    points.push(position);
    damageEnemy(state, current, damage);
    current = nearestFrom(state, position, stats.jump, hitIds);
  }
  const ttl = SPELL_EFFECT_DURATIONS.bolt;
  state.effects.push({ type: "bolt", points, ttl, maxTtl: ttl });
  return true;
}
