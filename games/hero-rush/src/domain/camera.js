import {
  CAMERA_ANCHOR, START_X, WIDTH, WORLD_WIDTH,
} from "../config/world.js";

export function updateCamera(state) {
  const target = state.hero.x - WIDTH * CAMERA_ANCHOR;
  state.cameraX = Math.max(0, Math.min(target, WORLD_WIDTH - WIDTH));
  state.maxDistance = Math.max(state.maxDistance, state.hero.x - START_X);
}
