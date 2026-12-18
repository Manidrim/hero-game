import {
  BLADE_RADIUS,
  ORBIT_HIT_COOLDOWN,
  ORBIT_TURNS,
  SPELLS,
} from "../config/spells.js";
import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";
import { spellDamage } from "./spell-stats.js";

function runtime(state, create = false) {
  let effect = state.spellEffects.find((item) => item.type === "orbit");
  if (!effect && create) {
    effect = { type: "orbit", angle: 0, remainingAngle: 0, blades: [] };
    state.spellEffects.push(effect);
  }
  return effect;
}

function updateBlades(state, effect, stats) {
  const origin = center(state.hero);
  effect.blades = Array.from({ length: stats.count }, (_, index) => {
    const angle = effect.angle + index * Math.PI * 2 / stats.count;
    return {
      x: origin.x + Math.cos(angle) * stats.range,
      y: origin.y + Math.sin(angle) * stats.range,
      angle,
    };
  });
}

function hitEnemies(state, effect, stats) {
  const damage = spellDamage(stats);
  for (const enemy of state.enemies) {
    if (enemy.dead || enemy.orbitCooldown > 0) continue;
    for (const blade of effect.blades) {
      const circle = { x: blade.x, y: blade.y, radius: BLADE_RADIUS };
      if (!circleHitsRect(circle, enemy)) continue;
      enemy.orbitCooldown = ORBIT_HIT_COOLDOWN;
      damageEnemy(state, enemy, damage);
      break;
    }
    if (state.status !== "playing") return;
  }
}

export function castOrbit(state, stats) {
  const effect = runtime(state, true);
  effect.angle = 0;
  effect.remainingAngle = ORBIT_TURNS * Math.PI * 2;
  updateBlades(state, effect, stats);
  return true;
}

export function updateOrbits(state, dt) {
  for (const enemy of state.enemies) {
    enemy.orbitCooldown = Math.max(0, (enemy.orbitCooldown ?? 0) - dt);
  }
  const effect = runtime(state);
  const spell = state.hero.spells.find((item) => item.id === "lames");
  if (!effect || !spell || effect.remainingAngle <= 0) return;
  const stats = SPELLS[spell.id].levels[spell.level - 1];
  const step = Math.min(effect.remainingAngle, stats.rotation * dt);
  effect.angle += step;
  effect.remainingAngle -= step;
  updateBlades(state, effect, stats);
  hitEnemies(state, effect, stats);
  if (state.status !== "playing") return;
  if (effect.remainingAngle <= 0) effect.blades = [];
}
