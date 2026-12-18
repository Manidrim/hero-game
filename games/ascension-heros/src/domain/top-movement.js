import { HERO } from "../config/balance.js";
import { moveTopBody } from "./top-physics.js";
import { updateShield } from "./shield.js";

export function updateTopHero(state, input, dt) {
  const hero = state.hero;
  hero.invulnerability = Math.max(0, hero.invulnerability - dt);
  updateShield(state, dt);
  const length = Math.hypot(input.move, input.vertical ?? 0);
  const x = length > 0 ? input.move / length : 0;
  const y = length > 0 ? (input.vertical ?? 0) / length : 0;
  if (length > 0) {
    hero.aimX = x;
    hero.aimY = y;
    if (x !== 0) hero.facing = Math.sign(x);
  }
  hero.vx = x * HERO.topSpeed;
  hero.vy = y * HERO.topSpeed;
  moveTopBody(state, hero, dt);
}
