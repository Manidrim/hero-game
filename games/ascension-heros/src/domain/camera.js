import { CAMERA } from "../config/balance.js";
import { VIEW, WORLD } from "../config/world.js";
import { clamp } from "../math/geometry.js";

export function updateCamera(state, dt) {
  const hero = state.hero;
  const targetX = clamp(hero.x + hero.w / 2 - VIEW.width / 2, 0, WORLD.width - VIEW.width);
  const targetY = clamp(hero.y + hero.h / 2 - VIEW.height / 2, 0, WORLD.height - VIEW.height);
  const alpha = 1 - Math.exp(-CAMERA.smoothing * dt);
  state.camera.x += (targetX - state.camera.x) * alpha;
  state.camera.y += (targetY - state.camera.y) * alpha;
}
