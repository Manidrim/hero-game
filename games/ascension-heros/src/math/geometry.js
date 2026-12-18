export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
    a.y < b.y + b.h && a.y + a.h > b.y;
}

export function center(body) {
  return { x: body.x + body.w / 2, y: body.y + body.h / 2 };
}

export function circleHitsRect(circle, rect) {
  const x = clamp(circle.x, rect.x, rect.x + rect.w);
  const y = clamp(circle.y, rect.y, rect.y + rect.h);
  return Math.hypot(circle.x - x, circle.y - y) <= circle.radius;
}
