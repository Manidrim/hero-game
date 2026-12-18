export const LEVEL_UP_OPTION_COUNT = 3;

export const XP_VALUES = {
  garde: 20,
  "chauve-souris": 25,
  boss: 150,
};

export function xpForLevel(playerLevel) {
  return 60 + 40 * (playerLevel - 1);
}
