import { WIDTH, HEIGHT, WALL } from "../config/arena.js";
import { clamp } from "../math/geometry.js";
import { spawnTrail } from "./particles.js";

// Déplace le héros selon le vecteur d'entrée (normalisé) en restant dans
// les murs de l'arène.
export function moveHero(state, vec, dt) {
  const hero = state.hero;
  const len = Math.hypot(vec.x, vec.y);
  if (len === 0) return;
  const step = hero.stats.speed * dt;
  hero.x = clamp(hero.x + (vec.x / len) * step, WALL, WIDTH - WALL);
  hero.y = clamp(hero.y + (vec.y / len) * step, WALL, HEIGHT - WALL);
  spawnTrail(state, hero.x, hero.y, {
    color: "rgba(108, 92, 231, 0.6)", size: 2.5, ttl: 0.35,
  });
}

// Le héros se régénère lentement hors combat comme en combat.
export function regenHero(state, dt) {
  const hero = state.hero;
  hero.hp = Math.min(hero.maxHp, hero.hp + hero.stats.regen * dt);
}
