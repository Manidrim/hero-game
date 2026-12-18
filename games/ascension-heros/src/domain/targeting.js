import { center } from "../math/geometry.js";

export function nearestEnemy(state, maxDistance) {
  const origin = center(state.hero);
  let nearest = null;
  let bestDistance = maxDistance;
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    const position = center(enemy);
    const distance = Math.hypot(position.x - origin.x, position.y - origin.y);
    if (distance >= bestDistance) continue;
    nearest = enemy;
    bestDistance = distance;
  }
  return nearest;
}
