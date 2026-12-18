import { hasUnlock, unlock } from "./progression.js";

function validKey(key) {
  return typeof key === "string" && key.length > 0;
}

export function addCurrency(progression, amount) {
  const value = Number.isFinite(amount) ? Math.max(0, Math.floor(amount)) : 0;
  progression.currency += value;
  return value;
}

export function purchaseUnlock(progression, definition) {
  if (!definition || !validKey(definition.id)) return false;
  if (!Number.isFinite(definition.cost) || definition.cost < 0) return false;
  if (hasUnlock(progression, definition.id) || progression.currency < definition.cost) return false;
  progression.currency -= definition.cost;
  return unlock(progression, definition.id);
}

export function unlockAchievement(progression, definition) {
  if (!definition || !validKey(definition.id)) return null;
  if (progression.achievements.includes(definition.id)) return null;
  progression.achievements.push(definition.id);
  addCurrency(progression, definition.reward);
  return definition;
}

export function incrementStat(progression, key, amount) {
  if (!validKey(key)) return 0;
  if (!Number.isFinite(amount)) return progression.stats[key] || 0;
  progression.stats[key] = (progression.stats[key] || 0) + amount;
  return progression.stats[key];
}

export function recordBest(progression, key, value) {
  if (!validKey(key) || !Number.isFinite(value)) return false;
  if (value <= (progression.best[key] || 0)) return false;
  progression.best[key] = value;
  return true;
}
