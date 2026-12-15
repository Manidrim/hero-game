import { angleTo, distance } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";

// Crée un projectile depuis le héros, visé sur `target` (ennemi ou direction
// aléatoire), avec un léger écart angulaire `spread`.
export function spawnProjectile(state, opts) {
  const hero = state.hero;
  let angle;
  if (opts.target && !opts.target.dead) {
    angle = angleTo(hero.x, hero.y, opts.target.x, opts.target.y);
  } else {
    angle = state.rng() * Math.PI * 2;
  }
  angle += opts.spread || 0;
  state.projectiles.push({
    id: state.nextId++,
    kind: opts.kind,
    x: hero.x, y: hero.y,
    vx: Math.cos(angle), vy: Math.sin(angle),
    dmg: opts.dmg, speed: opts.speed,
    maxRange: opts.maxRange, bounces: opts.bounces,
    pierce: !!opts.pierce,
    returning: false,
    traveled: 0,
    hitIds: new Set(),
  });
}

// Avance les projectiles, gère les ricochets, le retour du boomerang et les
// collisions avec les ennemis.
export function updateProjectiles(state, dt) {
  const hero = state.hero;
  state.projectiles = state.projectiles.filter((p) => {
    p.x += p.vx * p.speed * dt;
    p.y += p.vy * p.speed * dt;
    p.traveled += p.speed * dt;
    if (p.returning && distance(p.x, p.y, hero.x, hero.y) < hero.radius + 6) return false;
    if (p.traveled >= p.maxRange) {
      if (p.kind === "boomerang" && !p.returning) {
        p.returning = true;
        p.traveled = 0;
        p.maxRange = distance(p.x, p.y, hero.x, hero.y) + 40;
      } else return false;
    }
    if (p.returning) {
      const a = angleTo(p.x, p.y, hero.x, hero.y);
      p.vx = Math.cos(a); p.vy = Math.sin(a);
    }
    for (const e of state.enemies) {
      if (e.dead || p.hitIds.has(e.id)) continue;
      if (distance(p.x, p.y, e.x, e.y) < e.radius + 5) {
        damageEnemy(state, e, p.dmg);
        p.hitIds.add(e.id);
        if (!p.pierce) {
          p.bounces--;
          const next = nearestUnhit(state, p, e, 340);
          if (p.bounces < 0 || !next) return false;
          const a = angleTo(p.x, p.y, next.x, next.y);
          p.vx = Math.cos(a); p.vy = Math.sin(a);
          p.traveled = 0;
        }
      }
    }
    return true;
  });
}

// Prochain ennemi non encore touché par ce projectile, proche de `from`.
function nearestUnhit(state, p, from, maxDist) {
  let best = null;
  let bestD = maxDist;
  for (const e of state.enemies) {
    if (e.dead || p.hitIds.has(e.id)) continue;
    const d = distance(from.x, from.y, e.x, e.y);
    if (d < bestD) { bestD = d; best = e; }
  }
  return best;
}
