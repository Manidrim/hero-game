import { CHEST } from "../config/balance.js";
import { WEAPONS } from "../config/weapons.js";
import { meleeAttack } from "./melee.js";
import { fireProjectile } from "./projectiles.js";

export function weaponDamage(state) {
  const hero = state.hero;
  const definition = WEAPONS[hero.weapon];
  return definition.damage * (1 + (hero.weaponLevel - 1) * CHEST.powerStep);
}

export function updateWeapon(state, attackHeld, dt) {
  const hero = state.hero;
  hero.attackCooldown = Math.max(0, hero.attackCooldown - dt);
  if (!attackHeld || hero.attackCooldown > 0) return;
  const definition = WEAPONS[hero.weapon];
  const damage = weaponDamage(state);
  hero.attackCooldown = definition.cooldown;
  if (definition.kind === "projectile") fireProjectile(state, definition, damage);
  else meleeAttack(state, definition, damage);
}
