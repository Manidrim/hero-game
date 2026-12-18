import { center } from "../math/geometry.js";
import { damageEnemy } from "./damage.js";

export function meleeAttack(state, definition, damage) {
  const hero = state.hero;
  const origin = center(hero);
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    const position = center(enemy);
    const dx = position.x - origin.x;
    const dy = position.y - origin.y;
    const inFront = dx * hero.facing >= -12;
    if (inFront && Math.abs(dx) <= definition.range && Math.abs(dy) <= definition.verticalRange) {
      damageEnemy(state, enemy, damage);
    }
  }
  state.effects.push({
    type: hero.weapon,
    x: origin.x,
    y: origin.y,
    facing: hero.facing,
    range: definition.range,
    ttl: 0.2,
    maxTtl: 0.2,
  });
}
