import { CHEST, HERO } from "../config/balance.js";
import { SIDE_MAZE } from "../config/maze.js";
import { WORLD } from "../config/world.js";
import { mulberry32 } from "../math/rng.js";
import { createSideEnemies } from "./side-level-enemies.js";
import { createSideMaze } from "./side-maze.js";

function createChest(index, cell) {
  return {
    id: `coffre-${index}`,
    x: cell.x + (cell.w - CHEST.width) / 2,
    y: cell.y - CHEST.height,
    w: CHEST.width,
    h: CHEST.height,
    opened: false,
    guarded: true,
    guardsRequired: true,
  };
}

export function createSideLevel(seed) {
  const rng = mulberry32((seed ^ SIDE_MAZE.seedSalt) >>> 0);
  const { graph, objectives, cells, solution, obstacles } = createSideMaze();
  const start = cells[objectives.start];
  const exitCell = cells[objectives.exit];
  const ground = {
    id: "sol",
    x: 0,
    y: SIDE_MAZE.groundY,
    w: WORLD.width,
    h: WORLD.height - SIDE_MAZE.groundY,
    oneWay: false,
  };
  return {
    mode: "side",
    levelNumber: 1,
    hpMultiplier: SIDE_MAZE.hpMultiplier,
    bounds: { ...WORLD },
    spawn: { x: start.x + (start.w - HERO.width) / 2, y: start.y - HERO.height },
    platforms: [ground, ...obstacles],
    walls: [],
    chests: objectives.chests.map((index, chestIndex) =>
      createChest(chestIndex + 1, cells[index])),
    enemySpawns: createSideEnemies(objectives, cells, rng),
    exit: {
      x: exitCell.x + (exitCell.w - 70) / 2,
      y: exitCell.y - 100,
      w: 70,
      h: 100,
    },
    maze: { graph, objectives, cells, solution, obstacles },
  };
}
