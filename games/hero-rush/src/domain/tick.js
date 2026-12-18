import { updateMeteors } from "../../../dernier-debout/src/domain/meteor.js";
import { updateSingularities } from "../../../dernier-debout/src/domain/blackhole.js";
import { updateParticles } from "../../../dernier-debout/src/domain/particles.js";
import { updatePickups } from "../../../dernier-debout/src/domain/pickups.js";
import { updateProjectiles } from "../../../dernier-debout/src/domain/projectiles.js";
import { updateWeapons } from "../../../dernier-debout/src/domain/weapons-fire.js";
import { DESPAWN_DISTANCE, WIDTH } from "../config/world.js";
import { updateCamera } from "./camera.js";
import { updateEnemies } from "./enemy-movement.js";
import { moveHero, regenHero } from "./hero-movement.js";
import { updateSpawning } from "./spawning.js";

export function update(state, dt, controls) {
  if (!state.started || state.gameOver || state.paused) return;
  state.time += dt;
  moveHero(state, controls, dt);
  regenHero(state, dt);
  updateCamera(state);
  updateSpawning(state, dt);
  updateEnemies(state, dt);
  updateWeapons(state, dt);
  updateProjectiles(state, dt);
  updateMeteors(state, dt);
  updateSingularities(state, dt);
  updatePickups(state, dt);
  updateParticles(state, dt);
  updateEffects(state, dt);
  cleanupEnemies(state);
  if (state.hero.hp <= 0) {
    state.hero.hp = 0;
    state.gameOver = true;
    state.paused = false;
  }
}

function updateEffects(state, dt) {
  state.effects = state.effects.filter((effect) => {
    effect.ttl -= dt;
    return effect.ttl > 0;
  });
}

function cleanupEnemies(state) {
  const cameraCenter = state.cameraX + WIDTH / 2;
  state.enemies = state.enemies.filter((enemy) => (
    !enemy.dead && Math.abs(enemy.x - cameraCenter) < DESPAWN_DISTANCE
  ));
}
