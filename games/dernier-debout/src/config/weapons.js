// Les 7 armes du jeu. Chaque arme a 5 niveaux ; `levels[i]` décrit le niveau
// i+1 (dégâts, cadence, portée, etc.). `kind` pilote le comportement de tir.
export const WEAPONS = {
  lames: {
    name: "Lames orbitales", emoji: "🌀", kind: "orbit",
    description: "Des lames tournent autour de toi et tranchent au contact.",
    levels: [
      { dmg: 8, range: 70, count: 2, rot: 2.4 },
      { dmg: 11, range: 78, count: 2, rot: 2.7 },
      { dmg: 14, range: 86, count: 3, rot: 3.0 },
      { dmg: 18, range: 95, count: 3, rot: 3.3 },
      { dmg: 24, range: 105, count: 4, rot: 3.6 },
    ],
  },
  dague: {
    name: "Dague ricochet", emoji: "🔪", kind: "projectile",
    description: "Un projectile qui rebondit d'ennemi en ennemi.",
    levels: [
      { dmg: 10, cd: 0.85, speed: 430, maxRange: 420, bounces: 1 },
      { dmg: 13, cd: 0.80, speed: 450, maxRange: 460, bounces: 2 },
      { dmg: 16, cd: 0.75, speed: 470, maxRange: 500, bounces: 3 },
      { dmg: 20, cd: 0.70, speed: 490, maxRange: 540, bounces: 4 },
      { dmg: 26, cd: 0.62, speed: 520, maxRange: 600, bounces: 6 },
    ],
  },
  nova: {
    name: "Nova de givre", emoji: "❄️", kind: "nova",
    description: "Une pulsation de givre qui blesse et ralentit autour de toi.",
    levels: [
      { dmg: 12, cd: 3.4, range: 110 },
      { dmg: 16, cd: 3.1, range: 125 },
      { dmg: 21, cd: 2.8, range: 140 },
      { dmg: 27, cd: 2.5, range: 160 },
      { dmg: 34, cd: 2.2, range: 185 },
    ],
  },
  eclair: {
    name: "Chaîne d'éclairs", emoji: "⚡", kind: "chain",
    description: "La foudre frappe l'ennemi le plus proche et saute de cible en cible.",
    levels: [
      { dmg: 13, cd: 1.7, range: 240, chains: 2, jump: 130 },
      { dmg: 17, cd: 1.55, range: 260, chains: 3, jump: 140 },
      { dmg: 22, cd: 1.4, range: 280, chains: 4, jump: 150 },
      { dmg: 28, cd: 1.3, range: 300, chains: 5, jump: 160 },
      { dmg: 36, cd: 1.15, range: 330, chains: 7, jump: 180 },
    ],
  },
  boomerang: {
    name: "Boomerang", emoji: "🪃", kind: "boomerang",
    description: "Une lame tournoyante qui traverse tout sur son passage aller-retour.",
    levels: [
      { dmg: 12, cd: 2.6, speed: 400, maxRange: 320, count: 1 },
      { dmg: 15, cd: 2.4, speed: 420, maxRange: 360, count: 1 },
      { dmg: 19, cd: 2.2, speed: 440, maxRange: 400, count: 2 },
      { dmg: 24, cd: 2.0, speed: 460, maxRange: 440, count: 2 },
      { dmg: 30, cd: 1.8, speed: 500, maxRange: 500, count: 3 },
    ],
  },
  meteores: {
    name: "Pluie de météores", emoji: "☄️", kind: "meteor",
    description: "Des météores s'abattent sur les ennemis, dégâts de zone.",
    levels: [
      { dmg: 24, cd: 3.0, radius: 65, count: 1, delay: 0.8 },
      { dmg: 30, cd: 2.8, radius: 72, count: 2, delay: 0.8 },
      { dmg: 38, cd: 2.6, radius: 80, count: 2, delay: 0.7 },
      { dmg: 47, cd: 2.4, radius: 90, count: 3, delay: 0.7 },
      { dmg: 60, cd: 2.1, radius: 100, count: 4, delay: 0.6 },
    ],
  },
  trouNoir: {
    name: "Trou noir", emoji: "🕳️", kind: "blackhole",
    description: "Une singularité aspire les ennemis puis explose.",
    levels: [
      { dmg: 18, cd: 5.0, radius: 80, duration: 1.4, pull: 160 },
      { dmg: 24, cd: 4.6, radius: 90, duration: 1.6, pull: 180 },
      { dmg: 31, cd: 4.2, radius: 100, duration: 1.8, pull: 200 },
      { dmg: 40, cd: 3.8, radius: 115, duration: 2.0, pull: 220 },
      { dmg: 52, cd: 3.3, radius: 130, duration: 2.3, pull: 260 },
    ],
  },
};

// Ordre d'affichage des armes dans le HUD.
export const WEAPON_ORDER = [
  "lames", "dague", "nova", "eclair", "boomerang", "meteores", "trouNoir",
];
