import { damageEnemy } from "./damage.js";
import { distance } from "../math/geometry.js";

// Invoque `count` météores sur des ennemis aléatoires ; l'impact a lieu
// après `delay` secondes (cercle de visée affiché entre-temps).
export function fireMeteors(state, ls) {
  const alive = state.enemies.filter((e) => !e.dead);
  if (alive.length === 0) return false;
  const count = ls.count + state.hero.stats.projectiles;
  for (let i = 0; i < count; i++) {
    const target = alive[Math.floor(state.rng() * alive.length)];
    state.meteors.push({
      x: target.x, y: target.y,
      r: ls.radius * state.hero.stats.rangeMult,
      dmg: ls.dmg, timer: ls.delay, delay: ls.delay,
    });
  }
  return true;
}

// Fait tomber les météores arrivés à échéance : dégâts de zone + explosion.
export function updateMeteors(state, dt) {
  state.meteors = state.meteors.filter((m) => {
    m.timer -= dt;
    if (m.timer > 0) return true;
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (distance(m.x, m.y, e.x, e.y) <= m.r + e.radius) {
        damageEnemy(state, e, m.dmg);
      }
    }
    state.effects.push({
      type: "boom", x: m.x, y: m.y, r: m.r, ttl: 0.3, maxTtl: 0.3,
    });
    return false;
  });
}
