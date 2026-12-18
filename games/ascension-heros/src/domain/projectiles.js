import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { nearestEnemy } from "./targeting.js";

export function fireProjectile(state, definition, damage) {
  const hero = state.hero;
  const origin = center(hero);
  const target = nearestEnemy(state, definition.range);
  const targetPosition = target ? center(target) : null;
  const aimX = hero.aimX ?? hero.facing;
  const aimY = hero.aimY ?? 0;
  const angle = targetPosition
    ? Math.atan2(targetPosition.y - origin.y, targetPosition.x - origin.x)
    : Math.atan2(aimY, aimX);
  state.projectiles.push({
    id: state.nextId++,
    x: origin.x + aimX * 20,
    y: origin.y + aimY * 20,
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

function advance(state, projectile, dt, obstacles) {
  const travel = Math.hypot(projectile.vx, projectile.vy) * dt;
  const steps = Math.max(1, Math.ceil(travel / 8));
  for (let step = 0; step < steps; step += 1) {
    projectile.x += projectile.vx * dt / steps;
    projectile.y += projectile.vy * dt / steps;
    projectile.ttl -= dt / steps;
    if (projectile.ttl <= 0) return false;
    if (obstacles.some((obstacle) => circleHitsRect(projectile, obstacle))) return false;
    if (hitEnemy(state, projectile)) return false;
  }
  return true;
}

export function updateProjectiles(state, dt) {
  const obstacles = state.mode === "top" ? state.walls : state.platforms;
  state.projectiles = state.projectiles.filter((projectile) =>
    advance(state, projectile, dt, obstacles));
}
