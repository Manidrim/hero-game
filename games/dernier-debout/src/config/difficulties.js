export const DIFFICULTIES = [
  {
    id: "normal", unlockId: null, cost: 0, name: "Normale", emoji: "😌",
    description: "L’équilibre classique de Dernier Debout.",
    enemyHpMult: 1, enemyDamageMult: 1, spawnIntervalMult: 1, rewardMult: 1,
  },
  {
    id: "intense", unlockId: "difficulty:intense", cost: 150, name: "Intense", emoji: "🔥",
    description: "Ennemis plus résistants et apparitions plus fréquentes, récompenses ×1,5.",
    enemyHpMult: 1.25, enemyDamageMult: 1.15, spawnIntervalMult: 0.85, rewardMult: 1.5,
  },
];

export const DEFAULT_DIFFICULTY = DIFFICULTIES[0];

export function difficultyById(id) {
  return DIFFICULTIES.find((difficulty) => difficulty.id === id) || DEFAULT_DIFFICULTY;
}
