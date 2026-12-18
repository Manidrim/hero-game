import { ENEMIES, ENEMY_SPAWN_GAP } from "../config/enemies.js";
import { SIDE_MAZE, SIDE_SPAWN_ZONES } from "../config/maze.js";
import { WORLD } from "../config/world.js";
import { clamp, overlaps } from "../math/geometry.js";

function direction(rng) {
  return rng() < 0.5 ? -1 : 1;
}

function guard(x, minX, maxX, rng) {
  const width = ENEMIES.garde.width;
  const min = Math.max(0, minX);
  const max = Math.min(WORLD.width, maxX);
  return {
    type: "garde",
    platformId: "sol",
    x: clamp(x, min, Math.max(min, max - width)),
    minX: min,
    maxX: max,
    direction: direction(rng),
  };
}

function bat(x, rng) {
  const width = ENEMIES["chauve-souris"].width;
  const minX = Math.max(0, x - 150);
  const maxX = Math.min(WORLD.width, x + 150);
  const y = SIDE_MAZE.groundY - 110;
  return {
    type: "chauve-souris",
    x: clamp(x, minX, Math.max(minX, maxX - width)),
    y,
    baseY: y,
    minX,
    maxX,
    direction: direction(rng),
  };
}

function spawnBody(spawn) {
  const definition = ENEMIES[spawn.type];
  return {
    x: spawn.x,
    y: spawn.platformId ? SIDE_MAZE.groundY - definition.height : spawn.y,
    w: definition.width,
    h: definition.height,
  };
}

export function findFreeX(spawns, spawn) {
  const body = spawnBody(spawn);
  const candidates = [spawn.x];
  for (const other of spawns) {
    const position = spawnBody(other);
    candidates.push(position.x + position.w + ENEMY_SPAWN_GAP);
    candidates.push(position.x - body.w - ENEMY_SPAWN_GAP);
  }
  candidates.sort((a, b) => Math.abs(a - spawn.x) - Math.abs(b - spawn.x));
  for (const candidate of candidates) {
    const x = clamp(candidate, spawn.minX, Math.max(spawn.minX, spawn.maxX - body.w));
    const positioned = { ...body, x };
    if (!spawns.some((other) => overlaps(positioned, spawnBody(other)))) return x;
  }
  return null;
}

function placeSpawn(spawns, spawn) {
  const x = findFreeX(spawns, spawn);
  if (x === null) return false;
  spawn.x = x;
  spawns.push(spawn);
  return true;
}

export function createSideEnemies(objectives, cells, rng) {
  const spawns = [];
  for (const index of objectives.chests) {
    const cell = cells[index];
    const center = cell.x + cell.w / 2;
    const guards = [
      guard(center - 100, center - 220, center + 220, rng),
      guard(center + 60, center - 220, center + 220, rng),
    ];
    for (const spawn of guards) {
      if (!placeSpawn(spawns, spawn)) throw new Error("Zone de garde saturée.");
    }
  }
  for (let index = 0; index < SIDE_MAZE.optionalEnemies; index += 1) {
    const type = rng() < 0.25 ? "chauve-souris" : "garde";
    const width = ENEMIES[type].width;
    const zone = SIDE_SPAWN_ZONES[Math.floor(rng() * SIDE_SPAWN_ZONES.length)];
    const x = zone.min + rng() * (zone.max - zone.min - width);
    const spawn = type === "chauve-souris" ? bat(x, rng) : guard(x, x - 120, x + 120, rng);
    placeSpawn(spawns, spawn);
  }
  return spawns;
}
