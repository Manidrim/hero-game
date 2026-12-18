import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { nearestEnemy } from "./targeting.js";

export function fireProjectile(state, definition, damage) {
  const hero = state.hero;
  const origin = center(hero);
  const target = nearestEnemy(state, definition.range);
  const targetPosition = target ? center(target) : null;
  const angle = targetPosition
    ? Math.atan2(targetPosition.y - origin.y, targetPosition.x - origin.x)
    : hero.facing === 1 ? 0 : Math.PI;
  state.projectiles.push({
    id: state.nextId++,
    x: origin.x + hero.facing * 20,
    y: origin.y,
    vx: Math.cos(angle) * definition.speed,
    vy: Math.sin(angle) * definition.speed,
    radius: 5,
    damage,
    ttl: definition.range / definition.speed,
  });
}

function hitEnemy(state, projectile) {
  for (const enemy of state.enemies) {
    if (enemy.dead || !circleHitsRect(projectile, enemy)) continue;
    damageEnemy(state, enemy, projectile.damage);
    return true;
  }
  return false;
}

export function updateProjectiles(state, dt) {
  state.projectiles = state.projectiles.filter((projectile) => {
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;
    projectile.ttl -= dt;
    if (projectile.ttl <= 0) return false;
    if (state.platforms.some((platform) => circleHitsRect(projectile, platform))) return false;
    return !hitEnemy(state, projectile);
  });
}
