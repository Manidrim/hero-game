import { VIEW } from "../config/world.js";
import { center } from "../math/geometry.js";

const LINE_OF_SIGHT_STEP = 8;

function onScreen(state, enemy) {
  const camera = state.camera;
  return enemy.x + enemy.w >= camera.x && enemy.x <= camera.x + VIEW.width &&
    enemy.y + enemy.h >= camera.y && enemy.y <= camera.y + VIEW.height;
}

function insideSolid(point, platform) {
  return !platform.oneWay && point.x >= platform.x && point.x <= platform.x + platform.w &&
    point.y >= platform.y && point.y <= platform.y + platform.h;
}

function lineIsClear(state, start, end) {
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const steps = Math.max(1, Math.ceil(distance / LINE_OF_SIGHT_STEP));
  for (let index = 1; index < steps; index += 1) {
    const ratio = index / steps;
    const point = {
      x: start.x + (end.x - start.x) * ratio,
      y: start.y + (end.y - start.y) * ratio,
    };
    if (state.platforms.some((platform) => insideSolid(point, platform))) return false;
  }
  return true;
}

export function canSeeHero(state, enemy) {
  if (!onScreen(state, enemy)) return false;
  return lineIsClear(state, center(enemy), center(state.hero));
}
