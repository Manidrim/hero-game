import {
  BLADE_RADIUS,
  BOOMERANG_RETURN_MARGIN,
  BOOMERANG_ROTATION,
  BOOMERANG_SPREAD,
  BOOMERANG_TARGET_RANGE,
  SPELL_PROJECTILE_STEP,
} from "../config/spells.js";
import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { spellDamage } from "./spell-stats.js";
import { nearestEnemy } from "./targeting.js";

function heroDistance(state, projectile) {
  const hero = center(state.hero);
  return Math.hypot(hero.x - projectile.x, hero.y - projectile.y);
}

function baseAngle(state) {
  const origin = center(state.hero);
  const target = nearestEnemy(state, BOOMERANG_TARGET_RANGE);
  if (target) {
    const position = center(target);
    return Math.atan2(position.y - origin.y, position.x - origin.x);
  }
  return Math.atan2(state.hero.aimY ?? 0, state.hero.aimX ?? state.hero.facing);
}

export function castBoomerang(state, stats) {
  const origin = center(state.hero);
  const angle = baseAngle(state);
  const damage = spellDamage(stats);
  for (let index = 0; index < stats.count; index += 1) {
    const spread = (index - (stats.count - 1) / 2) * BOOMERANG_SPREAD;
    const direction = angle + spread;
    state.spellEffects.push({
      type: "boomerang",
      x: origin.x,
      y: origin.y,
      vx: Math.cos(direction),
      vy: Math.sin(direction),
      speed: stats.speed,
      maxRange: stats.maxRange,
      traveled: 0,
      returning: false,
      damage,
      hitIds: new Set(),
      rotation: direction,
      radius: BLADE_RADIUS,
    });
  }
  return true;
}

function startReturn(state, projectile) {
  projectile.returning = true;
  projectile.traveled = 0;
  projectile.maxRange = heroDistance(state, projectile) + BOOMERANG_RETURN_MARGIN;
}

function hitEnemies(state, projectile) {
  for (const enemy of state.enemies) {
    if (enemy.dead || projectile.hitIds.has(enemy.id)) continue;
    if (!circleHitsRect(projectile, enemy)) continue;
    projectile.hitIds.add(enemy.id);
    damageEnemy(state, enemy, projectile.damage);
    if (state.status !== "playing") return;
  }
}

function advance(state, projectile, dt) {
  const travel = projectile.speed * dt;
  const steps = Math.max(1, Math.ceil(travel / SPELL_PROJECTILE_STEP));
  const obstacles = state.mode === "top" ? state.walls : state.platforms;
  for (let step = 0; step < steps; step += 1) {
    projectile.rotation += BOOMERANG_ROTATION * dt / steps;
    if (projectile.returning) {
      const hero = center(state.hero);
      const dx = hero.x - projectile.x;
      const dy = hero.y - projectile.y;
      const distance = Math.hypot(dx, dy);
      if (distance <= Math.max(state.hero.w, state.hero.h) / 2 + BLADE_RADIUS) return false;
      projectile.vx = dx / distance;
      projectile.vy = dy / distance;
    }
    const next = {
      x: projectile.x + projectile.vx * travel / steps,
      y: projectile.y + projectile.vy * travel / steps,
      radius: projectile.radius,
    };
    if (obstacles.some((obstacle) => circleHitsRect(next, obstacle))) {
      if (projectile.returning) return false;
      startReturn(state, projectile);
      continue;
    }
    projectile.x = next.x;
    projectile.y = next.y;
    projectile.traveled += travel / steps;
    if (projectile.traveled >= projectile.maxRange) {
      if (projectile.returning) return false;
      startReturn(state, projectile);
    }
    hitEnemies(state, projectile);
    if (state.status !== "playing") return true;
  }
  return true;
}

export function updateBoomerangs(state, dt) {
  for (let index = state.spellEffects.length - 1; index >= 0; index -= 1) {
    const projectile = state.spellEffects[index];
    if (projectile.type !== "boomerang") continue;
    const active = advance(state, projectile, dt);
    if (state.status !== "playing") return;
    if (!active) state.spellEffects.splice(index, 1);
  }
}
