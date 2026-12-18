import { TOP_MAZE } from "../config/maze.js";
import { VIEW } from "../config/world.js";

function visible(body, camera) {
  return body.x + body.w >= camera.x && body.x <= camera.x + VIEW.width &&
    body.y + body.h >= camera.y && body.y <= camera.y + VIEW.height;
}

export function drawTopMaze(ctx, state) {
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, state.bounds.width, state.bounds.height);
  state.maze.cells.forEach((cell, index) => {
    if (!visible(cell, state.camera)) return;
    const col = index % TOP_MAZE.cols;
    const row = Math.floor(index / TOP_MAZE.cols);
    ctx.fillStyle = (col + row) % 2 === 0 ? "#1e293b" : "#243247";
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
  });
  ctx.fillStyle = "#64748b";
  for (const wall of state.walls) {
    if (visible(wall, state.camera)) ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
  }
}
