import { ENEMIES } from "../config/enemies.js";
import { SIDE_MAZE, SIDE_SPAWN_ZONES } from "../config/maze.js";
import { WORLD } from "../config/world.js";
import { clamp } from "../math/geometry.js";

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

export function createSideEnemies(objectives, cells, rng) {
  const spawns = [];
  for (const index of objectives.chests) {
    const cell = cells[index];
    const center = cell.x + cell.w / 2;
    spawns.push(guard(center - 100, center - 220, center + 220, rng));
    spawns.push(guard(center + 60, center - 220, center + 220, rng));
  }
  for (let index = 0; index < SIDE_MAZE.optionalEnemies; index += 1) {
    const type = rng() < 0.25 ? "chauve-souris" : "garde";
    const width = ENEMIES[type].width;
    const zone = SIDE_SPAWN_ZONES[Math.floor(rng() * SIDE_SPAWN_ZONES.length)];
    const x = zone.min + rng() * (zone.max - zone.min - width);
    if (type === "chauve-souris") spawns.push(bat(x, rng));
    else spawns.push(guard(x, x - 120, x + 120, rng));
  }
  return spawns;
}
