import {
  SPAWN_BASE_INTERVAL, SPAWN_MIN_INTERVAL, SPAWN_RAMP_PER_SEC, ELITE_EVERY,
} from "../config/balance.js";
import { ENEMY_TYPES, ENEMY_UNLOCK_TIME, ELITE_MULT } from "../config/enemies.js";
import { difficultyById } from "../config/difficulties.js";
import { randomEdgePoint } from "../math/geometry.js";
import { spawnBurst } from "./particles.js";

// Intervalle d'apparition courant : de plus en plus court avec le temps.
export function spawnInterval(time, difficultyId = "normal") {
  const base = Math.max(SPAWN_MIN_INTERVAL, SPAWN_BASE_INTERVAL - time * SPAWN_RAMP_PER_SEC);
  return base * difficultyById(difficultyId).spawnIntervalMult;
}

// Fait apparaître des ennemis tant que le minuteur est écoulé.
export function updateSpawning(state, dt) {
  state.spawnTimer -= dt;
  while (state.spawnTimer <= 0) {
    state.spawnTimer += spawnInterval(state.time, state.difficultyId);
    spawnEnemy(state, pickType(state));
  }
  // Un ennemi élite toutes les ELITE_EVERY secondes.
  const eliteIndex = Math.floor(state.time / ELITE_EVERY);
  if (eliteIndex > state.lastElite && state.time >= ELITE_EVERY) {
    state.lastElite = eliteIndex;
    spawnEnemy(state, pickType(state), true);
  }
}

// Choisit un type d'ennemi selon le temps écoulé (déblocages progressifs).
function pickType(state) {
  const unlocked = Object.keys(ENEMY_TYPES).filter(
    (k) => state.time >= (ENEMY_UNLOCK_TIME[k] || 0),
  );
  return unlocked[Math.floor(state.rng() * unlocked.length)];
}

function spawnEnemy(state, type, elite = false) {
  const base = ENEMY_TYPES[type];
  const pos = randomEdgePoint(state.rng);
  const m = elite ? ELITE_MULT : { hp: 1, dmg: 1, xp: 1, radius: 1 };
  const difficulty = difficultyById(state.difficultyId);
  const hp = base.hp * m.hp * difficulty.enemyHpMult;
  state.enemies.push({
    id: state.nextId++,
    type,
    x: pos.x, y: pos.y,
    hp,
    maxHp: hp,
    speed: base.speed,
    dmg: base.dmg * m.dmg * difficulty.enemyDamageMult,
    xp: base.xp * m.xp,
    radius: base.radius * m.radius,
    elite,
    touchCd: 0,
    orbitCd: 0,
    slowUntil: 0,
    dead: false,
  });
  spawnBurst(state, pos.x, pos.y, {
    count: elite ? 18 : 8,
    speed: elite ? 150 : 80,
    color: elite ? "#ff6b6b" : "#8ce99a",
    size: elite ? 4 : 2.5,
    ttl: 0.5,
  });
}
