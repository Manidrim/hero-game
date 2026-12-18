export const ACHIEVEMENTS = [
  {
    id: "first-kill", emoji: "🩸", name: "Première élimination", reward: 10,
    description: "Élimine ton premier ennemi.",
    condition: (run) => run.kills >= 1,
  },
  {
    id: "kills-100", emoji: "💯", name: "Cent ennemis", reward: 30,
    description: "Élimine 100 ennemis au total.",
    condition: (_run, meta) => (meta.stats.kills || 0) >= 100,
  },
  {
    id: "survive-5", emoji: "⏱️", name: "Cinq minutes", reward: 50,
    description: "Survis 5 minutes dans une partie.",
    condition: (run) => run.time >= 300,
  },
  {
    id: "survive-10", emoji: "🏆", name: "Dix minutes", reward: 100,
    description: "Survis 10 minutes dans une partie.",
    condition: (run) => run.time >= 600,
  },
  {
    id: "level-10", emoji: "⭐", name: "Niveau 10", reward: 40,
    description: "Atteins le niveau 10 dans une partie.",
    condition: (run) => run.level >= 10,
  },
  {
    id: "level-20", emoji: "🌟", name: "Niveau 20", reward: 80,
    description: "Atteins le niveau 20 dans une partie.",
    condition: (run) => run.level >= 20,
  },
];
