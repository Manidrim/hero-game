import { SPELL_EFFECT_DURATIONS } from "../config/spells.js";
import { center, circleHitsRect } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";

export function castMeteors(state, stats) {
  const alive = state.enemies.filter((enemy) => !enemy.dead);
  if (alive.length === 0) return false;
  for (let index = 0; index < stats.count; index += 1) {
    const target = alive[Math.floor(state.spellRng() * alive.length)];
    const position = center(target);
    state.spellEffects.push({
      type: "meteor",
      x: position.x,
      y: position.y,
      radius: stats.radius,
      damage: stats.damage,
      timer: stats.delay,
      delay: stats.delay,
    });
  }
  return true;
}

export function updateMeteors(state, dt) {
  for (let index = state.spellEffects.length - 1; index >= 0; index -= 1) {
    const meteor = state.spellEffects[index];
    meteor.timer -= dt;
    if (meteor.timer > 0) continue;
    for (const enemy of state.enemies) {
      if (!enemy.dead && circleHitsRect(meteor, enemy)) damageEnemy(state, enemy, meteor.damage);
    }
    const ttl = SPELL_EFFECT_DURATIONS.boom;
    state.effects.push({
      type: "boom", x: meteor.x, y: meteor.y, radius: meteor.radius, ttl, maxTtl: ttl,
    });
    state.spellEffects.splice(index, 1);
    if (state.status !== "playing") return;
  }
}
