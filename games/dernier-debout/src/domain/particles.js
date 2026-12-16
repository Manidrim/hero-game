// Système de particules : effets visuels temporaires (explosions, traces, spawns).
// Une particule = { x, y, vx, vy, ttl, maxTtl, size, color, drag }

// Fait apparaître une gerbe de particules à (x, y).
export function spawnBurst(state, x, y, opts = {}) {
  const count = opts.count ?? 10;
  const speed = opts.speed ?? 120;
  const color = opts.color ?? "#ffffff";
  const size = opts.size ?? 3;
  const ttl = opts.ttl ?? 0.6;
  for (let i = 0; i < count; i++) {
    const a = state.rng() * Math.PI * 2;
    const s = speed * (0.3 + state.rng() * 0.7);
    state.particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      ttl: ttl * (0.5 + state.rng() * 0.5),
      maxTtl: ttl,
      size: size * (0.5 + state.rng() * 0.5),
      color,
      drag: opts.drag ?? 0.92,
    });
  }
}

// Trail de particules derrière une entité en mouvement.
export function spawnTrail(state, x, y, opts = {}) {
  state.particles.push({
    x: x + (state.rng() - 0.5) * 4,
    y: y + (state.rng() - 0.5) * 4,
    vx: (state.rng() - 0.5) * 20,
    vy: (state.rng() - 0.5) * 20,
    ttl: opts.ttl ?? 0.4,
    maxTtl: opts.ttl ?? 0.4,
    size: opts.size ?? 2,
    color: opts.color ?? "#a5d8ff",
    drag: 0.9,
  });
}

// Fait avancer et vieillir toutes les particules ; retire les mortes.
export function updateParticles(state, dt) {
  state.particles = state.particles.filter((p) => {
    p.ttl -= dt;
    if (p.ttl <= 0) return false;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= p.drag;
    p.vy *= p.drag;
    return true;
  });
}
