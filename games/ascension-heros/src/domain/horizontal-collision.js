import { clamp, overlaps } from "../math/geometry.js";

function obstacles(state, body) {
  if (body === state.hero) return state.platforms;
  const enemies = state.enemies.filter((other) => other !== body && !other.dead);
  return [...state.platforms, ...enemies];
}

export function moveHorizontal(state, body, dt) {
  body.x += body.vx * dt;
  body.x = clamp(body.x, 0, state.bounds.width - body.w);
  for (const platform of obstacles(state, body)) {
    if (platform.oneWay || !overlaps(body, platform)) continue;
    if (body.vx > 0) body.x = platform.x - body.w;
    if (body.vx < 0) body.x = platform.x + platform.w;
    body.vx = 0;
  }
}
