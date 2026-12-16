// Types d'ennemis qui assaillent l'arène. `xp` = gemmes d'XP données à la mort.
export const ENEMY_TYPES = {
  rodeur: {
    name: "Rôdeur", emoji: "🧟", hp: 18, speed: 55, dmg: 8, xp: 1,
    radius: 12, color: "#8ce99a",
  },
  coureur: {
    name: "Coureur", emoji: "👾", hp: 10, speed: 100, dmg: 5, xp: 1,
    radius: 9, color: "#ffa94d",
  },
  brute: {
    name: "Brute", emoji: "👹", hp: 75, speed: 32, dmg: 16, xp: 4,
    radius: 18, color: "#e599f7",
  },
};

// Secondes à partir desquelles chaque type peut apparaître.
export const ENEMY_UNLOCK_TIME = { coureur: 30, brute: 75 };

// Multiplicateurs appliqués à un ennemi élite (tous les ELITE_EVERY secondes).
export const ELITE_MULT = { hp: 6, dmg: 2, xp: 10, radius: 1.8 };
