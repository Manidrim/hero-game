import { JUMP_VELOCITY, WORLD_WIDTH } from "../config/world.js";
import { applyGravity } from "./platforms.js";

export function moveHero(state, controls, dt) {
  const hero = state.hero;
  const direction = Math.sign(controls.x);
  hero.x = clamp(
    hero.x + direction * hero.stats.speed * dt,
    hero.radius,
    WORLD_WIDTH - hero.radius,
  );
  if (controls.jump && hero.onGround) {
    hero.vy = JUMP_VELOCITY;
    hero.onGround = false;
  }
  applyGravity(hero, dt, state.platforms);
}

export function regenHero(state, dt) {
  const hero = state.hero;
  hero.hp = Math.min(hero.maxHp, hero.hp + hero.stats.regen * dt);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
