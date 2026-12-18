import { clamp, overlaps } from "../math/geometry.js";

export function moveHorizontal(state, body, dt) {
  body.x += body.vx * dt;
  body.x = clamp(body.x, 0, state.bounds.width - body.w);
  for (const platform of state.platforms) {
    if (platform.oneWay || !overlaps(body, platform)) continue;
    if (body.vx > 0) body.x = platform.x - body.w;
    if (body.vx < 0) body.x = platform.x + platform.w;
    body.vx = 0;
  }
}
