import { shuffle } from "../math/shuffle.js";

function neighbors(maze, index) {
  const col = index % maze.cols;
  const row = Math.floor(index / maze.cols);
  const result = [];
  if (col > 0) result.push(index - 1);
  if (col + 1 < maze.cols) result.push(index + 1);
  if (row > 0) result.push(index - maze.cols);
  if (row + 1 < maze.rows) result.push(index + maze.cols);
  return result;
}

export function createMazeGraph(cols, rows, rng, startIndex = 0) {
  const maze = {
    cols,
    rows,
    startIndex,
    cells: Array.from({ length: cols * rows }, (_, index) => ({
      index,
      links: [],
      visited: false,
    })),
  };
  const stack = [startIndex];
  maze.cells[startIndex].visited = true;
  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const available = shuffle(neighbors(maze, current), rng)
      .filter((index) => !maze.cells[index].visited);
    if (available.length === 0) {
      stack.pop();
      continue;
    }
    const next = available[0];
    maze.cells[current].links.push(next);
    maze.cells[next].links.push(current);
    maze.cells[next].visited = true;
    stack.push(next);
  }
  return maze;
}
