import { SIDE_MAZE, SIDE_OBSTACLES, SIDE_POINTS } from "../config/maze.js";

export function createSideMaze() {
  const cells = SIDE_POINTS.map((point) => ({
    id: point.id,
    x: point.x - SIDE_MAZE.pointSize / 2,
    y: SIDE_MAZE.groundY,
    w: SIDE_MAZE.pointSize,
    h: 0,
  }));
  const obstacles = SIDE_OBSTACLES.map((obstacle, index) => ({
    id: `obstacle-${index + 1}`,
    x: obstacle.x,
    y: SIDE_MAZE.groundY - obstacle.height,
    w: SIDE_MAZE.obstacleWidth,
    h: obstacle.height,
    oneWay: false,
  }));
  const links = cells.map(() => []);
  for (let index = 1; index < cells.length; index += 1) {
    links[index - 1].push(index);
    links[index].push(index - 1);
  }
  const objectives = { start: 2, exit: 2, chests: [0, 1, 3] };
  return {
    cells,
    obstacles,
    solution: [2, 1, 0, 3, 2],
    objectives,
    graph: {
      cols: cells.length,
      rows: 1,
      startIndex: objectives.start,
      cells: cells.map((cell, index) => ({ index, links: links[index], visited: true })),
    },
  };
}
