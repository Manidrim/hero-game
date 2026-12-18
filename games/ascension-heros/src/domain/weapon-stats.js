import { CHEST } from "../config/balance.js";
import { WEAPONS } from "../config/weapons.js";

export function weaponDamage(state) {
  const hero = state.hero;
  const definition = WEAPONS[hero.weapon];
  return definition.damage * (1 + (hero.weaponLevel - 1) * CHEST.powerStep);
}

export function weaponCooldown(state) {
  const hero = state.hero;
  const definition = WEAPONS[hero.weapon];
  const multiplier = Math.max(
    CHEST.minCooldownMultiplier,
    1 - (hero.weaponLevel - 1) * CHEST.cooldownStep,
  );
  return definition.cooldown * multiplier;
}

export function weaponRange(state) {
  const hero = state.hero;
  const definition = WEAPONS[hero.weapon];
  return definition.range * (1 + (hero.weaponLevel - 1) * CHEST.rangeStep);
}

export function weaponDefinition(state) {
  const hero = state.hero;
  const definition = WEAPONS[hero.weapon];
  const range = weaponRange(state);
  const rangeMultiplier = range / definition.range;
  return {
    ...definition,
    range,
    ...(definition.verticalRange === undefined ? {} : {
      verticalRange: definition.verticalRange * rangeMultiplier,
    }),
  };
}
