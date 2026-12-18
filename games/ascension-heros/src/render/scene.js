import { VIEW } from "../config/world.js";
import { drawBackground } from "./background.js";
import { drawChests } from "./chests.js";
import { drawEffects } from "./effects.js";
import { drawEnemies } from "./enemies.js";
import { drawExit } from "./exit.js";
import { drawFloaters } from "./floaters.js";
import { drawHero } from "./hero.js";
import { drawPlatforms } from "./platforms.js";
import { drawProjectiles } from "./projectiles.js";
import { drawTopEnemies } from "./top-enemies.js";
import { drawTopHero } from "./top-hero.js";
import { drawTopMaze } from "./top-maze.js";

export function draw(ctx, state) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawBackground(ctx, state);
  ctx.save();
  ctx.translate(-Math.round(state.camera.x), -Math.round(state.camera.y));
  if (state.mode === "top") drawTopMaze(ctx, state);
  else drawPlatforms(ctx, state);
  drawExit(ctx, state);
  drawChests(ctx, state);
  drawProjectiles(ctx, state);
  if (state.mode === "top") {
    drawTopEnemies(ctx, state);
    drawTopHero(ctx, state);
  } else {
    drawEnemies(ctx, state);
    drawHero(ctx, state);
  }
  drawEffects(ctx, state);
  drawFloaters(ctx, state);
  ctx.restore();
}
