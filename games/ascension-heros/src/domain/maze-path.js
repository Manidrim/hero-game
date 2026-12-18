import { OBJECTIVE_FRACTIONS } from "../config/maze.js";

export function mazeDistances(maze, startIndex) {
  const distances = Array(maze.cells.length).fill(Infinity);
  const previous = Array(maze.cells.length).fill(-1);
  const queue = [startIndex];
  distances[startIndex] = 0;
  for (let head = 0; head < queue.length; head += 1) {
    const current = queue[head];
    for (const next of maze.cells[current].links) {
      if (distances[next] !== Infinity) continue;
      distances[next] = distances[current] + 1;
      previous[next] = current;
      queue.push(next);
    }
  }
  return { distances, previous };
}

export function mazePath(maze, startIndex, endIndex) {
  const { distances, previous } = mazeDistances(maze, startIndex);
  if (distances[endIndex] === Infinity) return [];
  const path = [endIndex];
  while (path[path.length - 1] !== startIndex) {
    path.push(previous[path[path.length - 1]]);
  }
  return path.reverse();
}

export function chooseObjectives(maze) {
  const { distances } = mazeDistances(maze, maze.startIndex);
  const ordered = maze.cells.map((cell) => cell.index).sort((a, b) =>
    distances[a] - distances[b] || a - b);
  if (ordered.length < 5 || ordered.some((index) => distances[index] === Infinity)) {
    throw new Error("Le labyrinthe doit contenir au moins cinq cases connectées.");
  }
  const exit = ordered[ordered.length - 1];
  const candidates = ordered.slice(1, -1);
  const chests = OBJECTIVE_FRACTIONS.map((fraction) =>
    candidates[Math.floor(fraction * (candidates.length - 1))]);
  return { start: maze.startIndex, exit, chests };
}
