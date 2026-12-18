export const MAX_SPELLS = 2;
export const MAX_SPELL_LEVEL = 10;
export const SPELL_DAMAGE_MULTIPLIER = 2;
export const SLOW_MULTIPLIER = 0.45;
export const EMPTY_CAST_COOLDOWN = 0.15;
export const SPELL_EFFECT_DURATIONS = { nova: 0.35, bolt: 0.18 };
export const BOLT_VISUALS = {
  color: "#93c5fd",
  width: 10,
  glow: 14,
  particleColor: "#dbeafe",
  particleCount: 6,
  particleRadius: 2.5,
  particleSpread: 22,
  particleRise: 10,
};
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
      { damage: 54, cooldown: 10, range: 160, slowDuration: 1.2 },
      { damage: 68, cooldown: 10, range: 185, slowDuration: 1.2 },
      { damage: 82, cooldown: 10, range: 210, slowDuration: 1.2 },
      { damage: 96, cooldown: 10, range: 235, slowDuration: 1.2 },
      { damage: 110, cooldown: 10, range: 260, slowDuration: 1.2 },
      { damage: 124, cooldown: 10, range: 285, slowDuration: 1.2 },
      { damage: 138, cooldown: 10, range: 310, slowDuration: 1.2 },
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
      { damage: 56, cooldown: 10, range: 300, chains: 5, jump: 160 },
      { damage: 72, cooldown: 10, range: 330, chains: 7, jump: 180 },
      { damage: 88, cooldown: 10, range: 360, chains: 9, jump: 200 },
      { damage: 104, cooldown: 10, range: 390, chains: 11, jump: 220 },
      { damage: 120, cooldown: 10, range: 420, chains: 13, jump: 240 },
      { damage: 136, cooldown: 10, range: 450, chains: 15, jump: 260 },
      { damage: 152, cooldown: 10, range: 480, chains: 17, jump: 280 },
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
      { damage: 48, cooldown: 10, speed: 460, maxRange: 440, count: 2 },
      { damage: 60, cooldown: 10, speed: 520, maxRange: 500, count: 3 },
      { damage: 72, cooldown: 10, speed: 580, maxRange: 560, count: 4 },
      { damage: 84, cooldown: 10, speed: 640, maxRange: 620, count: 5 },
      { damage: 96, cooldown: 10, speed: 700, maxRange: 680, count: 6 },
      { damage: 108, cooldown: 10, speed: 760, maxRange: 740, count: 7 },
      { damage: 120, cooldown: 10, speed: 820, maxRange: 800, count: 8 },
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
      { damage: 36, cooldown: 10, range: 95, count: 3, rotation: ORBIT_ROTATION },
      { damage: 48, cooldown: 10, range: 105, count: 4, rotation: ORBIT_ROTATION },
      { damage: 60, cooldown: 10, range: 115, count: 5, rotation: ORBIT_ROTATION },
      { damage: 72, cooldown: 10, range: 125, count: 6, rotation: ORBIT_ROTATION },
      { damage: 84, cooldown: 10, range: 135, count: 7, rotation: ORBIT_ROTATION },
      { damage: 96, cooldown: 10, range: 145, count: 8, rotation: ORBIT_ROTATION },
      { damage: 108, cooldown: 10, range: 155, count: 9, rotation: ORBIT_ROTATION },
    ],
  },
};

export const SPELL_KEYS = Object.keys(SPELLS);
