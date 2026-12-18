import { CHEST, HERO } from "../config/balance.js";
import { ENEMIES } from "../config/enemies.js";
import { TOP_MAZE } from "../config/maze.js";
import { mulberry32 } from "../math/rng.js";
import { shuffle } from "../math/shuffle.js";
import { createMazeGraph } from "./maze-generation.js";
import { chooseObjectives } from "./maze-path.js";
import { createTopWalls, topBounds, topCellRect } from "./top-walls.js";

function centered(cell, width, height) {
  return {
    x: cell.x + (cell.w - width) / 2,
    y: cell.y + (cell.h - height) / 2,
    w: width,
    h: height,
  };
}

function createEnemies(graph, objectives, cells, rng) {
  const candidates = shuffle(graph.cells.map((cell) => cell.index)
    .filter((index) => index !== objectives.start), rng);
  return candidates.slice(0, TOP_MAZE.optionalEnemies).map((index) => {
    const cell = cells[index];
    const type = rng() < 0.25 ? "chauve-souris" : "garde";
    const definition = ENEMIES[type];
    const body = centered(cell, definition.width, definition.height);
    return {
      ...body,
      type,
      baseY: body.y,
      minX: cell.x,
      maxX: cell.x + cell.w,
      direction: rng() < 0.5 ? -1 : 1,
    };
  });
}

export function createTopLevel(seed) {
  const rng = mulberry32((seed ^ TOP_MAZE.seedSalt) >>> 0);
  const startIndex = Math.floor(rng() * TOP_MAZE.cols * TOP_MAZE.rows);
  const graph = createMazeGraph(TOP_MAZE.cols, TOP_MAZE.rows, rng, startIndex);
  const objectives = chooseObjectives(graph);
  const cells = graph.cells.map((cell) => topCellRect(cell.index));
  const chests = objectives.chests.map((index, chestIndex) => ({
    ...centered(cells[index], CHEST.width, CHEST.height),
    id: `coffre-${chestIndex + 1}`,
    opened: false,
    guarded: false,
    guardsRequired: false,
  }));
  return {
    mode: "top",
    levelNumber: 2,
    hpMultiplier: TOP_MAZE.hpMultiplier,
    bounds: topBounds(),
    spawn: centered(cells[objectives.start], HERO.width, HERO.height),
    platforms: [],
    walls: createTopWalls(graph),
    chests,
    enemySpawns: createEnemies(graph, objectives, cells, rng),
    exit: { ...centered(cells[objectives.exit], 50, 50) },
    maze: { graph, objectives, cells },
  };
}
