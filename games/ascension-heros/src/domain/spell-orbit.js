import { BLADE_RADIUS, ORBIT_HIT_COOLDOWN, SPELLS } from "../config/spells.js";
import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";

function runtime(state) {
  let effect = state.spellEffects.find((item) => item.type === "orbit");
  if (!effect) {
    effect = { type: "orbit", angle: 0, blades: [] };
    state.spellEffects.push(effect);
  }
  return effect;
}

export function updateOrbit(state, spell, dt) {
  const stats = SPELLS[spell.id].levels[spell.level - 1];
  const effect = runtime(state);
  effect.angle = (effect.angle + stats.rotation * dt) % (Math.PI * 2);
  const origin = center(state.hero);
  effect.blades = Array.from({ length: stats.count }, (_, index) => {
    const angle = effect.angle + index * Math.PI * 2 / stats.count;
    return {
      x: origin.x + Math.cos(angle) * stats.range,
      y: origin.y + Math.sin(angle) * stats.range,
      angle,
    };
  });
  for (const enemy of state.enemies) {
    enemy.orbitCooldown = Math.max(0, (enemy.orbitCooldown ?? 0) - dt);
    if (enemy.dead || enemy.orbitCooldown > 0) continue;
    for (const blade of effect.blades) {
      const circle = { x: blade.x, y: blade.y, radius: BLADE_RADIUS };
      if (!circleHitsRect(circle, enemy)) continue;
      enemy.orbitCooldown = ORBIT_HIT_COOLDOWN;
      damageEnemy(state, enemy, stats.damage);
      break;
    }
    if (state.status !== "playing") return;
  }
}

export function updateOrbits(state, dt) {
  for (const spell of state.hero.spells) {
    if (SPELLS[spell.id].kind !== "orbit") continue;
    updateOrbit(state, spell, dt);
    if (state.status !== "playing") return;
  }
}
