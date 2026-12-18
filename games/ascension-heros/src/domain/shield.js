import { HERO } from "../config/balance.js";

export function updateShield(state, dt) {
  const hero = state.hero;
  if (hero.shieldDelay > 0) {
    hero.shieldDelay = Math.max(0, hero.shieldDelay - dt);
    return;
  }
  hero.shield = Math.min(hero.maxShield, hero.shield + HERO.shieldRegen * dt);
}
