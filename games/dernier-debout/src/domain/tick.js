import { moveHero, regenHero } from "./hero-movement.js";
import { updateSpawning } from "./spawning.js";
import { updateEnemies } from "./enemy-movement.js";
import { updateWeapons } from "./weapons-fire.js";
import { updateProjectiles } from "./projectiles.js";
import { updateMeteors } from "./meteor.js";
import { updateSingularities } from "./blackhole.js";
import { updatePickups } from "./pickups.js";
import { updateParticles } from "./particles.js";

// Avance le monde d'une frame. En pause (choix de carte) ou game over, le
// monde est figé mais reste rendu.
export function update(state, dt, moveVec) {
  if (state.gameOver || state.paused) return;
  state.time += dt;
  moveHero(state, moveVec, dt);
  regenHero(state, dt);
  updateSpawning(state, dt);
  updateEnemies(state, dt);
  updateWeapons(state, dt);
  updateProjectiles(state, dt);
  updateMeteors(state, dt);
  updateSingularities(state, dt);
  updatePickups(state, dt);
  updateParticles(state, dt);
  updateEffects(state, dt);
  state.enemies = state.enemies.filter((e) => !e.dead);
  if (state.hero.hp <= 0) {
    state.hero.hp = 0;
    state.gameOver = true;
    state.paused = false;
  }
}

// Fait vieillir les effets visuels (anneaux, éclairs, explosions).
function updateEffects(state, dt) {
  state.effects = state.effects.filter((fx) => {
    fx.ttl -= dt;
    return fx.ttl > 0;
  });
}
