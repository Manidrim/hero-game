import { damageEnemy } from "./damage.js";
import { distance, moveToward } from "../math/geometry.js";

// Pose une singularité sur l'ennemi le plus proche : elle aspire les ennemis
// alentour pendant `duration` secondes, puis explose en dégâts de zone.
export function fireBlackhole(state, ls) {
  const alive = state.enemies.filter((e) => !e.dead);
  if (alive.length === 0) return false;
  let target = alive[0];
  let bestD = Infinity;
  for (const e of alive) {
    const d = distance(state.hero.x, state.hero.y, e.x, e.y);
    if (d < bestD) { bestD = d; target = e; }
  }
  const r = ls.radius * state.hero.stats.rangeMult;
  state.singularities.push({
    x: target.x, y: target.y,
    r, dmg: ls.dmg, duration: ls.duration, pull: ls.pull,
    ttl: ls.duration,
  });
  return true;
}

// Aspire les ennemis vers le centre ; à expiration, dégâts de zone.
export function updateSingularities(state, dt) {
  state.singularities = state.singularities.filter((s) => {
    s.ttl -= dt;
    for (const e of state.enemies) {
      if (e.dead) continue;
      const d = distance(s.x, s.y, e.x, e.y);
      if (d < s.r * 1.8 && d > 1) {
        const pos = moveToward(e.x, e.y, s.x, s.y, s.pull * dt);
        e.x = pos.x; e.y = pos.y;
      }
    }
    if (s.ttl > 0) return true;
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (distance(s.x, s.y, e.x, e.y) <= s.r + e.radius) {
        damageEnemy(state, e, s.dmg);
      }
    }
    state.effects.push({
      type: "boom", x: s.x, y: s.y, r: s.r, ttl: 0.4, maxTtl: 0.4,
    });
    return false;
  });
}
