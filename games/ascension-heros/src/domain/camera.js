import { CAMERA } from "../config/balance.js";
import { VIEW } from "../config/world.js";
import { clamp } from "../math/geometry.js";

function target(body, bounds) {
  return {
    x: clamp(body.x + body.w / 2 - VIEW.width / 2, 0, Math.max(0, bounds.width - VIEW.width)),
    y: clamp(body.y + body.h / 2 - VIEW.height / 2, 0, Math.max(0, bounds.height - VIEW.height)),
  };
}

export function createCamera(body, bounds) {
  return target(body, bounds);
}

export function updateCamera(state, dt) {
  const destination = target(state.hero, state.bounds);
  const alpha = 1 - Math.exp(-CAMERA.smoothing * dt);
  state.camera.x += (destination.x - state.camera.x) * alpha;
  state.camera.y += (destination.y - state.camera.y) * alpha;
}
