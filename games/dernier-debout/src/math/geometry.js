import { WIDTH, HEIGHT } from "../config/arena.js";

// Distance euclidienne entre deux points.
export const distance = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

// Contraint une valeur dans l'intervalle [min, max].
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Angle (radians) du point a vers le point b.
export const angleTo = (ax, ay, bx, by) => Math.atan2(by - ay, bx - ax);

// Avance le point (x, y) vers (tx, ty) d'au plus `step` pixels. Retourne la
// nouvelle position.
export function moveToward(x, y, tx, ty, step) {
  const d = distance(x, y, tx, ty);
  if (d <= step || d === 0) return { x: tx, y: ty };
  const k = step / d;
  return { x: x + (tx - x) * k, y: y + (ty - y) * k };
}

// Point aléatoire sur le bord de l'arène (là où apparaissent les ennemis).
export function randomEdgePoint(rng) {
  const side = Math.floor(rng() * 4);
  if (side === 0) return { x: rng() * WIDTH, y: 0 };
  if (side === 1) return { x: rng() * WIDTH, y: HEIGHT };
  if (side === 2) return { x: 0, y: rng() * HEIGHT };
  return { x: WIDTH, y: rng() * HEIGHT };
}
