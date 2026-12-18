import { VIEW } from "../config/world.js";

function visible(platform, camera) {
  return platform.x + platform.w >= camera.x && platform.x <= camera.x + VIEW.width &&
    platform.y + platform.h >= camera.y && platform.y <= camera.y + VIEW.height;
}

export function drawPlatforms(ctx, state) {
  for (const platform of state.platforms) {
    if (!visible(platform, state.camera)) continue;
    ctx.fillStyle = platform.oneWay ? "#293c55" : "#172536";
    ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
    ctx.fillStyle = platform.oneWay ? "#5eead4" : "#47617a";
    ctx.fillRect(platform.x, platform.y, platform.w, 6);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let x = platform.x + 14; x < platform.x + platform.w; x += 34) {
      ctx.fillRect(x, platform.y + 12, 18, 3);
    }
  }
}
