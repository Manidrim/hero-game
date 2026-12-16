import { WEAPONS } from "../config/weapons.js";
import { updateOrbit } from "./orbit.js";
import { spawnProjectile } from "./projectiles.js";
import { fireNova } from "./nova.js";
import { fireChain } from "./chain.js";
import { fireMeteors } from "./meteor.js";
import { fireBlackhole } from "./blackhole.js";

// Fait tirer chaque arme possédée quand sa cadence le permet.
export function updateWeapons(state, dt) {
  for (const [key, weapon] of Object.entries(state.hero.weapons)) {
    const rt = state.rt[key] || (state.rt[key] = { cd: 0, angle: 0 });
    const def = WEAPONS[key];
    const ls = def.levels[weapon.level - 1];
    if (def.kind === "orbit") {
      updateOrbit(state, rt, ls, dt);
      continue;
    }
    rt.cd -= dt;
    if (rt.cd > 0) continue;
    const fired = fireWeapon(state, def, ls);
    // Sans cible, on réessaie presque aussitôt ; sinon on attend la cadence.
    rt.cd = fired ? ls.cd * state.hero.stats.cooldownMult : 0.15;
  }
}

function fireWeapon(state, def, ls) {
  switch (def.kind) {
    case "projectile": return fireProjectiles(state, ls);
    case "boomerang": return fireBoomerangs(state, ls);
    case "nova": return fireNova(state, ls);
    case "chain": return fireChain(state, ls);
    case "meteor": return fireMeteors(state, ls);
    case "blackhole": return fireBlackhole(state, ls);
    default: return false;
  }
}

// Dague ricochet : un projectile par exemplaire, visée sur l'ennemi le plus proche.
function fireProjectiles(state, ls) {
  const target = nearestEnemy(state, 700);
  const count = 1 + state.hero.stats.projectiles;
  for (let i = 0; i < count; i++) {
    spawnProjectile(state, {
      kind: "dague", dmg: ls.dmg, speed: ls.speed,
      maxRange: ls.maxRange, bounces: ls.bounces,
      target, spread: count > 1 ? (i - (count - 1) / 2) * 0.25 : 0,
    });
  }
  return true;
}

// Boomerang : traverse tout à l'aller, puis revient vers le héros.
function fireBoomerangs(state, ls) {
  const target = nearestEnemy(state, 700);
  const count = ls.count + state.hero.stats.projectiles;
  for (let i = 0; i < count; i++) {
    spawnProjectile(state, {
      kind: "boomerang", dmg: ls.dmg, speed: ls.speed,
      maxRange: ls.maxRange, bounces: Infinity, pierce: true,
      target, spread: count > 1 ? (i - (count - 1) / 2) * 0.3 : 0,
    });
  }
  return true;
}

// Ennemi vivant le plus proche du héros, dans `maxDist` (null sinon).
export function nearestEnemy(state, maxDist) {
  const hero = state.hero;
  let best = null;
  let bestD = maxDist;
  for (const e of state.enemies) {
    if (e.dead) continue;
    const d = Math.hypot(e.x - hero.x, e.y - hero.y);
    if (d < bestD) { bestD = d; best = e; }
  }
  return best;
}
