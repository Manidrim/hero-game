import { damageEnemy } from "./damage.js";
import { distance } from "../math/geometry.js";

// Pulsation de givre autour du héros : dégâts de zone + ralentissement.
export function fireNova(state, ls) {
  const hero = state.hero;
  const range = ls.range * hero.stats.rangeMult;
  let hit = false;
  for (const e of state.enemies) {
    if (e.dead) continue;
    if (distance(hero.x, hero.y, e.x, e.y) <= range + e.radius) {
      damageEnemy(state, e, ls.dmg);
      e.slowUntil = state.time + 1.2;
      hit = true;
    }
  }
  state.effects.push({
    type: "nova", x: hero.x, y: hero.y, r: range, ttl: 0.35, maxTtl: 0.35,
  });
  return hit;
}
