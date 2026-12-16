import { damageEnemy } from "./damage.js";
import { distance } from "../math/geometry.js";
import { nearestEnemy } from "./weapons-fire.js";

// Foudre en chaîne : frappe l'ennemi le plus proche, puis saute aux `chains`
// cibles suivantes dans un rayon `jump`.
export function fireChain(state, ls) {
  const hero = state.hero;
  const range = ls.range * hero.stats.rangeMult;
  let current = nearestEnemy(state, range);
  if (!current) return false;
  const points = [{ x: hero.x, y: hero.y }];
  const hitIds = new Set();
  for (let i = 0; i <= ls.chains && current; i++) {
    damageEnemy(state, current, ls.dmg);
    points.push({ x: current.x, y: current.y });
    hitIds.add(current.id);
    current = nearestFrom(state, current, ls.jump, hitIds);
  }
  state.effects.push({ type: "bolt", points, ttl: 0.18, maxTtl: 0.18 });
  return true;
}

// Ennemi vivant le plus proche de `from`, hors `hitIds`, dans `maxDist`.
function nearestFrom(state, from, maxDist, hitIds) {
  let best = null;
  let bestD = maxDist;
  for (const e of state.enemies) {
    if (e.dead || hitIds.has(e.id)) continue;
    const d = distance(from.x, from.y, e.x, e.y);
    if (d < bestD) { bestD = d; best = e; }
  }
  return best;
}
