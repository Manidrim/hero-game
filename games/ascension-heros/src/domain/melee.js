import { center } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";

export function meleeAttack(state, definition, damage) {
  const hero = state.hero;
  const origin = center(hero);
  const aimX = hero.aimX ?? hero.facing;
  const aimY = hero.aimY ?? 0;
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    const position = center(enemy);
    const dx = position.x - origin.x;
    const dy = position.y - origin.y;
    const forward = dx * aimX + dy * aimY;
    const sideDistance = Math.abs(dx * aimY - dy * aimX);
    if (forward >= -12 && forward <= definition.range && sideDistance <= definition.verticalRange) {
      damageEnemy(state, enemy, damage);
    }
  }
  state.effects.push({
    type: hero.weapon,
    x: origin.x,
    y: origin.y,
    angle: Math.atan2(aimY, aimX),
    range: definition.range,
    ttl: 0.2,
    maxTtl: 0.2,
  });
}
