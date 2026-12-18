import { DEFAULT_DIFFICULTY, DIFFICULTIES } from "../config/difficulty.js";

export function difficultyMultiplier(state) {
  return DIFFICULTIES[state.difficulty ?? DEFAULT_DIFFICULTY].hpMultiplier;
}

export function applyDifficultyToEnemies(state, levelMultiplier = 1) {
  const multiplier = difficultyMultiplier(state) * levelMultiplier;
  for (const enemy of state.enemies) {
    enemy.hp *= multiplier;
    enemy.maxHp *= multiplier;
  }
}

export function setDifficulty(state, difficulty) {
  if (!DIFFICULTIES[difficulty]) throw new Error(`Difficulté inconnue : ${difficulty}`);
  const previous = difficultyMultiplier(state);
  const next = DIFFICULTIES[difficulty].hpMultiplier;
  if (previous === next) {
    state.difficulty = difficulty;
    return;
  }
  const ratio = next / previous;
  for (const enemy of state.enemies) {
    enemy.hp *= ratio;
    enemy.maxHp *= ratio;
  }
  state.difficulty = difficulty;
}
