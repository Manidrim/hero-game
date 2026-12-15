import { CONTACT_CD } from "../config/balance.js";
import { distance, moveToward } from "../math/geometry.js";
import { damageHero } from "./damage.js";

// Déplace les ennemis vers le héros, applique le ralentissement de givre
// et les dégâts de contact.
export function updateEnemies(state, dt) {
  const hero = state.hero;
  for (const e of state.enemies) {
    if (e.dead) continue;
    e.touchCd -= dt;
    e.orbitCd -= dt;
    const slowed = state.time < e.slowUntil;
    const speed = e.speed * (slowed ? 0.45 : 1);
    const pos = moveToward(e.x, e.y, hero.x, hero.y, speed * dt);
    e.x = pos.x; e.y = pos.y;
    if (distance(e.x, e.y, hero.x, hero.y) < e.radius + hero.radius) {
      if (e.touchCd <= 0) {
        damageHero(state, e.dmg);
        e.touchCd = CONTACT_CD;
      }
    }
  }
}
