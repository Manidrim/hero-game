import { meleeAttack } from "./melee.js";
import { fireProjectile } from "./projectiles.js";
import { weaponCooldown, weaponDamage, weaponDefinition } from "./weapon-stats.js";

export { weaponCooldown, weaponDamage, weaponRange } from "./weapon-stats.js";

export function updateWeapon(state, attackHeld, dt) {
  const hero = state.hero;
  hero.attackCooldown = Math.max(0, hero.attackCooldown - dt);
  if (!attackHeld || hero.attackCooldown > 0) return;
  const definition = weaponDefinition(state);
  hero.attackCooldown = weaponCooldown(state);
  const damage = weaponDamage(state);
  if (definition.kind === "projectile") fireProjectile(state, definition, damage);
  else meleeAttack(state, definition, damage);
}
