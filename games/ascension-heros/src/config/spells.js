export const MAX_SPELLS = 2;
export const MAX_SPELL_LEVEL = 3;
export const SLOW_MULTIPLIER = 0.45;
export const EMPTY_CAST_COOLDOWN = 0.15;
export const SPELL_EFFECT_DURATIONS = { nova: 0.35, bolt: 0.18, boom: 0.3 };

export const SPELLS = {
  nova: {
    name: "Nova de givre",
    icon: "❄️",
    description: "Une pulsation de givre qui blesse et ralentit autour de toi.",
    levels: [
      { damage: 12, cooldown: 3.4, range: 110, slowDuration: 1.2 },
      { damage: 16, cooldown: 3.1, range: 125, slowDuration: 1.2 },
      { damage: 21, cooldown: 2.8, range: 140, slowDuration: 1.2 },
    ],
  },
  eclair: {
    name: "Chaîne d’éclairs",
    icon: "⚡",
    description: "La foudre frappe l’ennemi le plus proche et saute de cible en cible.",
    levels: [
      { damage: 13, cooldown: 1.7, range: 240, chains: 2, jump: 130 },
      { damage: 17, cooldown: 1.55, range: 260, chains: 3, jump: 140 },
      { damage: 22, cooldown: 1.4, range: 280, chains: 4, jump: 150 },
    ],
  },
  meteores: {
    name: "Pluie de météores",
    icon: "☄️",
    description: "Des météores s’abattent sur les ennemis et infligent des dégâts de zone.",
    levels: [
      { damage: 24, cooldown: 3, radius: 65, count: 1, delay: 0.8 },
      { damage: 30, cooldown: 2.8, radius: 72, count: 2, delay: 0.8 },
      { damage: 38, cooldown: 2.6, radius: 80, count: 2, delay: 0.7 },
    ],
  },
};

export const SPELL_KEYS = Object.keys(SPELLS);
