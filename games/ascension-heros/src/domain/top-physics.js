import { clamp, overlaps } from "../math/geometry.js";

function moveHorizontal(state, body, dt) {
  body.x += body.vx * dt;
  body.x = clamp(body.x, 0, state.bounds.width - body.w);
  for (const wall of state.walls) {
    if (!overlaps(body, wall)) continue;
    if (body.vx > 0) body.x = wall.x - body.w;
    if (body.vx < 0) body.x = wall.x + wall.w;
    body.vx = 0;
  }
}

function moveVertical(state, body, dt) {
  body.y += body.vy * dt;
  body.y = clamp(body.y, 0, state.bounds.height - body.h);
  for (const wall of state.walls) {
    if (!overlaps(body, wall)) continue;
    if (body.vy > 0) body.y = wall.y - body.h;
    if (body.vy < 0) body.y = wall.y + wall.h;
    body.vy = 0;
  }
}

export function moveTopBody(state, body, dt) {
  moveHorizontal(state, body, dt);
  moveVertical(state, body, dt);
}
