import { createCamera } from "./camera.js";
import { applyDifficultyToEnemies } from "./difficulty.js";
import { createEnemy } from "./enemy-factory.js";

export function applyLevel(state, level, hero) {
  let nextId = 1;
  const enemies = level.enemySpawns.map((spawn, index) =>
    createEnemy(spawn, nextId++, index, level.platforms));
  Object.assign(state, {
    mode: level.mode,
    levelNumber: level.levelNumber,
    levelHpMultiplier: level.hpMultiplier ?? 1,
    spellEffects: [],
    bounds: level.bounds,
    maze: level.maze,
    hero,
    platforms: level.platforms,
    walls: level.walls,
    chests: level.chests,
    enemies,
    exit: level.exit,
    projectiles: [],
    effects: [],
    floaters: [],
    chestsOpened: 0,
    boss: null,
    bossDefeated: false,
    nextId,
    camera: createCamera(hero, level.bounds),
  });
  applyDifficultyToEnemies(state, state.levelHpMultiplier);
}
