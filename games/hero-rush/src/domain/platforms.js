import { GRAVITY, MAX_FALL_SPEED } from "../config/world.js";

export function applyGravity(entity, dt, platforms) {
  const previousBottom = entity.y + entity.radius;
  entity.vy = Math.min(MAX_FALL_SPEED, entity.vy + GRAVITY * dt);
  entity.y += entity.vy * dt;
  entity.onGround = false;
  if (entity.vy < 0) return;
  const bottom = entity.y + entity.radius;
  const landing = platforms
    .filter((p) => crossesTop(entity, p, previousBottom, bottom))
    .sort((a, b) => a.y - b.y)[0];
  if (!landing) return;
  entity.y = landing.y - entity.radius;
  entity.vy = 0;
  entity.onGround = true;
}

function crossesTop(entity, platform, previousBottom, bottom) {
  const horizontal = entity.x + entity.radius > platform.x
    && entity.x - entity.radius < platform.x + platform.w;
  return horizontal && previousBottom <= platform.y && bottom >= platform.y;
}

export function surfaceAt(x, platforms) {
  const platform = platforms
    .filter((p) => x >= p.x && x <= p.x + p.w)
    .sort((a, b) => a.y - b.y)[0];
  return platform ? platform.y : platforms[0].y;
}
