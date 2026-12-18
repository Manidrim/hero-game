export function updateEffects(state, dt) {
  state.effects = state.effects.filter((effect) => {
    effect.ttl -= dt;
    return effect.ttl > 0;
  });
}
