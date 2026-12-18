export const ENEMIES = {
  garde: {
    width: 42,
    height: 46,
    hp: 70,
    speed: 75,
    damage: 14,
    aggro: 360,
    color: "#ef476f",
  },
  "chauve-souris": {
    width: 42,
    height: 30,
    hp: 40,
    speed: 110,
    damage: 10,
    aggro: 430,
    color: "#b388ff",
  },
  boss: {
    width: 64,
    height: 64,
    hp: 600,
    speed: 65,
    damage: 24,
    aggro: 650,
    color: "#f59e0b",
  },
};

export const ENEMY_ATTACK_COOLDOWN = 1;
export const ENEMY_COLLISION_TIME = 0.35;
export const ENEMY_SPAWN_GAP = 8;
