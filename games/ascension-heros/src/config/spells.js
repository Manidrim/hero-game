export const MAX_SPELLS = 2;
export const MAX_SPELL_LEVEL = 3;
export const SLOW_MULTIPLIER = 0.45;
export const EMPTY_CAST_COOLDOWN = 0.15;
export const SPELL_EFFECT_DURATIONS = { nova: 0.35, bolt: 0.18 };
export const ORBIT_HIT_COOLDOWN = 0.35;
export const BLADE_RADIUS = 9;
export const BOOMERANG_TARGET_RANGE = 700;
export const BOOMERANG_SPREAD = 0.3;
export const BOOMERANG_ROTATION = 12;
export const BOOMERANG_RETURN_MARGIN = 40;
export const SPELL_PROJECTILE_STEP = 8;
export const ORBIT_TURNS = 5;
const ORBIT_DURATION = 5;
const ORBIT_ROTATION = ORBIT_TURNS * Math.PI * 2 / ORBIT_DURATION;

export const SPELLS = {
  nova: {
    name: "Nova de givre",
    icon: "❄️",
    kind: "nova",
    description: "Une pulsation de givre qui blesse et ralentit autour de toi.",
    levels: [
      { damage: 24, cooldown: 10, range: 110, slowDuration: 1.2 },
      { damage: 32, cooldown: 10, range: 125, slowDuration: 1.2 },
      { damage: 42, cooldown: 10, range: 140, slowDuration: 1.2 },
    ],
  },
  eclair: {
    name: "Chaîne d’éclairs",
    icon: "⚡",
    kind: "chain",
    description: "La foudre frappe l’ennemi le plus proche et saute de cible en cible.",
    levels: [
      { damage: 26, cooldown: 10, range: 240, chains: 2, jump: 130 },
      { damage: 34, cooldown: 10, range: 260, chains: 3, jump: 140 },
      { damage: 44, cooldown: 10, range: 280, chains: 4, jump: 150 },
    ],
  },
  boomerang: {
    name: "Boomerang",
    icon: "🪃",
    kind: "boomerang",
    description: "Une lame qui traverse les ennemis à l’aller puis revient vers toi.",
    levels: [
      { damage: 24, cooldown: 10, speed: 400, maxRange: 320, count: 1 },
      { damage: 30, cooldown: 10, speed: 420, maxRange: 360, count: 1 },
      { damage: 38, cooldown: 10, speed: 440, maxRange: 400, count: 2 },
    ],
  },
  lames: {
    name: "Lames orbitales",
    icon: "🌀",
    kind: "orbit",
    description: `Effectue ${ORBIT_TURNS} tours autour de toi après activation.`,
    levels: [
      { damage: 16, cooldown: 10, range: 70, count: 2, rotation: ORBIT_ROTATION },
      { damage: 22, cooldown: 10, range: 78, count: 2, rotation: ORBIT_ROTATION },
      { damage: 28, cooldown: 10, range: 86, count: 3, rotation: ORBIT_ROTATION },
    ],
  },
};

export const SPELL_KEYS = Object.keys(SPELLS);
