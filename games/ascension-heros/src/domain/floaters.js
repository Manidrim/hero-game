import { DAMAGE_FLOATER } from "../config/balance.js";

export function addDamageFloater(state, enemy, amount) {
  state.floaters.push({
    x: enemy.x + enemy.w / 2,
    y: enemy.y,
    text: `-${Math.round(amount)}`,
    ttl: DAMAGE_FLOATER.ttl,
    maxTtl: DAMAGE_FLOATER.ttl,
  });
}

export function updateFloaters(state, dt) {
  state.floaters = state.floaters.filter((floater) => {
    floater.y -= DAMAGE_FLOATER.riseSpeed * dt;
    floater.ttl -= dt;
    return floater.ttl > 0;
  });
}
