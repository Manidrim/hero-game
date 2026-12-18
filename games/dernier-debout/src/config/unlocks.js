import { HEROES } from "./heroes.js";
import { DIFFICULTIES } from "./difficulties.js";
import { STARTING_WEAPON_UNLOCK } from "./progression.js";

function definition(item) {
  return {
    id: item.unlockId,
    cost: item.cost,
    name: item.name,
    emoji: item.emoji,
    description: item.description,
  };
}

export const UNLOCK_DEFINITIONS = [
  STARTING_WEAPON_UNLOCK,
  ...HEROES.filter((hero) => hero.unlockId).map(definition),
  ...DIFFICULTIES.filter((difficulty) => difficulty.unlockId).map(definition),
];
