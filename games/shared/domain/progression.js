export function createProgression() {
  return {
    version: 1,
    currency: 0,
    achievements: [],
    unlocked: [],
    stats: {},
    best: {},
    selection: {},
  };
}

function stringList(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === "string"))];
}

function objectValue(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function numericRecord(value) {
  return Object.fromEntries(
    Object.entries(objectValue(value)).filter(([, item]) => Number.isFinite(item) && item >= 0),
  );
}

export function normalizeProgression(value) {
  const base = createProgression();
  if (!value || typeof value !== "object" || Array.isArray(value)) return base;
  return {
    version: 1,
    currency: Number.isFinite(value.currency) ? Math.max(0, Math.floor(value.currency)) : 0,
    achievements: stringList(value.achievements),
    unlocked: stringList(value.unlocked),
    stats: numericRecord(value.stats),
    best: numericRecord(value.best),
    selection: { ...objectValue(value.selection) },
  };
}

export function hasUnlock(progression, id) {
  return progression.unlocked.includes(id);
}

export function unlock(progression, id) {
  if (typeof id !== "string" || !id || hasUnlock(progression, id)) return false;
  progression.unlocked.push(id);
  return true;
}
