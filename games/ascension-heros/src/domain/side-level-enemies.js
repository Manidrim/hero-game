import { ENEMIES } from "../config/enemies.js";
import { SIDE_MAZE } from "../config/maze.js";
import { WORLD } from "../config/world.js";
import { shuffle } from "../math/shuffle.js";

function direction(rng) {
  return rng() < 0.5 ? -1 : 1;
}

function guard(cell, x, rng) {
  return {
    type: "garde",
    platformId: cell.id,
    x,
    minX: cell.x + 8,
    maxX: cell.x + cell.w - 8,
    direction: direction(rng),
  };
}

function bat(cell, rng) {
  const width = ENEMIES["chauve-souris"].width;
  const y = cell.y - 110;
  return {
    type: "chauve-souris",
    x: cell.x + (cell.w - width) / 2,
    y,
    baseY: y,
    minX: Math.max(0, cell.x - 50),
    maxX: Math.min(WORLD.width, cell.x + cell.w + 50),
    direction: direction(rng),
  };
}

export function createSideEnemies(graph, objectives, cells, rng) {
  const spawns = [];
  for (const index of objectives.chests) {
    const cell = cells[index];
    spawns.push(guard(cell, cell.x + 18, rng));
    spawns.push(guard(cell, cell.x + cell.w - 60, rng));
  }
  const excluded = new Set([objectives.start, objectives.exit, ...objectives.chests]);
  const candidates = shuffle(graph.cells.map((cell) => cell.index)
    .filter((index) => !excluded.has(index)), rng);
  for (let index = 0; index < SIDE_MAZE.optionalEnemies; index += 1) {
    const cell = cells[candidates[index]];
    if (rng() < 0.25) spawns.push(bat(cell, rng));
    else spawns.push(guard(cell, cell.x + 20 + rng() * (cell.w - 80), rng));
  }
  return spawns;
}
