export const WEAPON_MAX_LEVEL = 5;

export const WEAPONS = {
  epee: {
    name: "Épée",
    icon: "🗡️",
    kind: "melee",
    damage: 38,
    cooldown: 0.45,
    range: 84,
    verticalRange: 72,
  },
  pistolet: {
    name: "Pistolet",
    icon: "🔫",
    kind: "projectile",
    damage: 24,
    cooldown: 0.34,
    range: 620,
    speed: 780,
  },
  fouet: {
    name: "Fouet",
    icon: "🪢",
    kind: "melee",
    damage: 22,
    cooldown: 0.6,
    range: 154,
    verticalRange: 104,
  },
};

export const WEAPON_KEYS = Object.keys(WEAPONS);
