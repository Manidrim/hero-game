import { damageEnemy } from "./damage.js";
import { distance } from "../math/geometry.js";

// Fait tourner les lames orbitales autour du héros et blesse les ennemis
// qui entrent en contact avec une lame.
export function updateOrbit(state, rt, ls, dt) {
  const hero = state.hero;
  rt.angle += ls.rot * dt;
  const range = ls.range * hero.stats.rangeMult;
  for (let i = 0; i < ls.count; i++) {
    const a = rt.angle + (i * 2 * Math.PI) / ls.count;
    const bx = hero.x + Math.cos(a) * range;
    const by = hero.y + Math.sin(a) * range;
    for (const e of state.enemies) {
      if (e.dead || e.orbitCd > 0) continue;
      if (distance(bx, by, e.x, e.y) < e.radius + 9) {
        damageEnemy(state, e, ls.dmg);
        e.orbitCd = 0.35; // une même lame ne touche pas deux fois de suite
      }
    }
  }
}
