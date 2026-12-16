import { distance, moveToward } from "../math/geometry.js";
import { addXp } from "./leveling.js";
import { spawnBurst } from "./particles.js";

// Ramasse les gemmes d'XP : attirées par le héros dans le rayon d'aimant,
// elles lui donnent de l'XP au contact.
export function updatePickups(state, dt) {
  const hero = state.hero;
  state.gems = state.gems.filter((g) => {
    const d = distance(g.x, g.y, hero.x, hero.y);
    if (d < hero.stats.magnet) {
      const pos = moveToward(g.x, g.y, hero.x, hero.y, 320 * dt);
      g.x = pos.x; g.y = pos.y;
    }
    if (distance(g.x, g.y, hero.x, hero.y) < hero.radius + 6) {
      addXp(state, g.value);
      spawnBurst(state, g.x, g.y, {
        count: 6, speed: 60, color: "#4dd8ff", size: 2, ttl: 0.35,
      });
      return false;
    }
    return true;
  });
}
