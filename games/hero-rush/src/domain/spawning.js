import {
  ELITE_EVERY, SPAWN_BASE_INTERVAL, SPAWN_MIN_INTERVAL, SPAWN_RAMP_PER_SEC,
} from "../../../dernier-debout/src/config/balance.js";
import {
  ENEMY_TYPES, ENEMY_UNLOCK_TIME,
} from "../../../dernier-debout/src/config/enemies.js";
import {
  SPAWN_MARGIN, WIDTH, WORLD_WIDTH,
} from "../config/world.js";
import { spawnEnemy } from "./enemy-factory.js";

export function spawnInterval(time) {
  return Math.max(SPAWN_MIN_INTERVAL, SPAWN_BASE_INTERVAL - time * SPAWN_RAMP_PER_SEC);
}

export function updateSpawning(state, dt) {
  state.spawnTimer -= dt;
  while (state.spawnTimer <= 0) {
    state.spawnTimer += spawnInterval(state.time);
    spawnAtEdge(state, pickType(state));
  }
  const eliteIndex = Math.floor(state.time / ELITE_EVERY);
  if (eliteIndex > state.lastElite && state.time >= ELITE_EVERY) {
    state.lastElite = eliteIndex;
    spawnAtEdge(state, pickType(state), true);
  }
}

function pickType(state) {
  const unlocked = Object.keys(ENEMY_TYPES).filter(
    (key) => state.time >= (ENEMY_UNLOCK_TIME[key] || 0),
  );
  return unlocked[Math.floor(state.rng() * unlocked.length)];
}

function spawnAtEdge(state, type, elite = false) {
  let side = state.rng() < 0.5 ? -1 : 1;
  if (state.cameraX <= 0) side = 1;
  if (state.cameraX >= WORLD_WIDTH - WIDTH) side = -1;
  const offset = side < 0 ? -SPAWN_MARGIN : WIDTH + SPAWN_MARGIN;
  spawnEnemy(state, type, state.cameraX + offset, elite);
}
