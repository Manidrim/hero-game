export const HEROES = [
  {
    id: "equilibre", unlockId: null, cost: 0, name: "Équilibré", emoji: "🦸",
    rgb: "108, 92, 231", description: "Statistiques équilibrées, sans bonus ni malus.",
    modifiers: {},
  },
  {
    id: "gardien", unlockId: "hero:gardien", cost: 120, name: "Gardien", emoji: "🛡️",
    rgb: "0, 210, 211", description: "+20 PV et +1 armure, mais -10 % de vitesse.",
    modifiers: { maxHp: 20, armor: 1, speedMult: 0.9 },
  },
  {
    id: "lame", unlockId: "hero:lame", cost: 200, name: "Lame", emoji: "🗡️",
    rgb: "255, 107, 107", description: "+15 % de dégâts et +10 % de vitesse, mais -20 PV.",
    modifiers: { maxHp: -20, damageMult: 1.15, speedMult: 1.1 },
  },
];

export const DEFAULT_HERO = HEROES[0];

export function heroById(id) {
  return HEROES.find((hero) => hero.id === id) || DEFAULT_HERO;
}
