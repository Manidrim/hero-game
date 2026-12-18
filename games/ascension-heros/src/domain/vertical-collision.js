import { overlaps } from "../math/geometry.js";

function land(body, platform) {
  body.y = platform.y - body.h;
  body.vy = 0;
  body.grounded = true;
  body.groundId = platform.id;
}

function landOnOneWay(body, platform, previousBottom) {
  const crossing = previousBottom <= platform.y && body.y + body.h >= platform.y;
  if (body.vy >= 0 && (body.dropTimer ?? 0) <= 0 && crossing) land(body, platform);
}

function collideWithSolid(body, platform, previousY, previousBottom) {
  if (!overlaps(body, platform)) return;
  if (body.vy >= 0 && previousBottom <= platform.y) land(body, platform);
  if (body.vy < 0 && previousY >= platform.y + platform.h) {
    body.y = platform.y + platform.h;
    body.vy = 0;
  }
}

export function moveVertical(state, body, dt) {
  const previousY = body.y;
  const previousBottom = previousY + body.h;
  body.y += body.vy * dt;
  body.grounded = false;
  body.groundId = null;
  if (body.y < 0) {
    body.y = 0;
    body.vy = 0;
  }
  for (const platform of state.platforms) {
    const horizontal = body.x + body.w > platform.x && body.x < platform.x + platform.w;
    if (!horizontal) continue;
    if (platform.oneWay) landOnOneWay(body, platform, previousBottom);
    else collideWithSolid(body, platform, previousY, previousBottom);
  }
}
