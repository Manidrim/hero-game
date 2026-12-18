import { SIDE_MAZE, SIDE_MAIN_PLATFORMS } from "../config/maze.js";

function platform(id, x, y, w) {
  return { id, x, y, w, h: SIDE_MAZE.platformHeight, oneWay: true };
}

export function createSideMaze() {
  const cells = SIDE_MAIN_PLATFORMS.map((cell, index) =>
    platform(`p${index + 1}`, cell.x, cell.y, cell.w));
  const links = cells.map(() => []);
  const connect = (a, b) => {
    links[a].push(b);
    links[b].push(a);
  };
  for (let index = 1; index < cells.length; index += 1) connect(index - 1, index);
  for (const start of SIDE_MAZE.shaftStarts) {
    const base = cells[start];
    let previous = start;
    for (let depth = 1; depth <= 2; depth += 1) {
      const index = cells.length;
      const x = base.x + (base.w - SIDE_MAZE.branchWidth) / 2;
      cells.push(platform(`branch-${index}`, x, base.y + depth * SIDE_MAZE.branchStepY, SIDE_MAZE.branchWidth));
      links.push([]);
      connect(previous, index);
      previous = index;
    }
    const index = cells.length;
    const last = cells[previous];
    cells.push(platform(`branch-${index}`, last.x + last.w + SIDE_MAZE.branchGap, last.y, SIDE_MAZE.branchWidth));
    links.push([]);
    connect(previous, index);
  }
  const mainLength = SIDE_MAIN_PLATFORMS.length;
  return {
    cells,
    solution: Array.from({ length: mainLength }, (_, index) => index),
    objectives: { start: 0, exit: mainLength - 1, chests: [4, 12, 16] },
    graph: {
      cols: cells.length,
      rows: 1,
      startIndex: 0,
      cells: cells.map((cell, index) => ({ index, links: links[index], visited: true })),
    },
  };
}
