import { TOP_MAZE } from "../config/maze.js";

export function topBounds() {
  return {
    width: TOP_MAZE.cols * TOP_MAZE.cellSize + (TOP_MAZE.cols + 1) * TOP_MAZE.wallSize,
    height: TOP_MAZE.rows * TOP_MAZE.cellSize + (TOP_MAZE.rows + 1) * TOP_MAZE.wallSize,
  };
}

export function topCellRect(index) {
  const col = index % TOP_MAZE.cols;
  const row = Math.floor(index / TOP_MAZE.cols);
  const stride = TOP_MAZE.cellSize + TOP_MAZE.wallSize;
  return {
    id: `cell-${index}`,
    x: TOP_MAZE.wallSize + col * stride,
    y: TOP_MAZE.wallSize + row * stride,
    w: TOP_MAZE.cellSize,
    h: TOP_MAZE.cellSize,
  };
}

function connected(graph, a, b) {
  return graph.cells[a].links.includes(b);
}

export function createTopWalls(graph) {
  const { cols, rows, cellSize, wallSize } = TOP_MAZE;
  const stride = cellSize + wallSize;
  const walls = [];
  for (let row = 0; row <= rows; row += 1) {
    for (let col = 0; col <= cols; col += 1) {
      walls.push({ x: col * stride, y: row * stride, w: wallSize, h: wallSize });
    }
  }
  for (let col = 0; col <= cols; col += 1) {
    for (let row = 0; row < rows; row += 1) {
      const open = col > 0 && col < cols && connected(graph, row * cols + col - 1, row * cols + col);
      if (!open) walls.push({ x: col * stride, y: wallSize + row * stride, w: wallSize, h: cellSize });
    }
  }
  for (let row = 0; row <= rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const open = row > 0 && row < rows && connected(graph, (row - 1) * cols + col, row * cols + col);
      if (!open) walls.push({ x: wallSize + col * stride, y: row * stride, w: cellSize, h: wallSize });
    }
  }
  return walls;
}
