import { GROUND_Y, WIDTH } from "../config/world.js";

export function drawPlatforms(ctx, state) {
  for (const platform of state.platforms) {
    const visible = platform.x + platform.w >= state.cameraX
      && platform.x <= state.cameraX + WIDTH;
    if (!visible) continue;
    ctx.fillStyle = platform.y === GROUND_Y ? "#27273d" : "#34345a";
    ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
    ctx.fillStyle = platform.y === GROUND_Y ? "#55c98b" : "#74d99f";
    ctx.fillRect(platform.x, platform.y, platform.w, 6);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let x = platform.x + 18; x < platform.x + platform.w; x += 42) {
      ctx.fillRect(x, platform.y + 12, 20, 3);
    }
  }
}
