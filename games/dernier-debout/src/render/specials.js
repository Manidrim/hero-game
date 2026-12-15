// Trous noirs actifs et cercles de visée des météores en approche.
export function drawSingularities(ctx, state) {
  for (const s of state.singularities) {
    const k = s.ttl / s.duration;
    ctx.fillStyle = "rgba(20, 10, 40, 0.85)";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (1.2 - 0.2 * k), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#b197fc";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (1.2 - 0.2 * k), 0, Math.PI * 2); ctx.stroke();
  }
}

export function drawMeteors(ctx, state) {
  for (const m of state.meteors) {
    const k = 1 - m.timer / m.delay; // progression de la visée
    ctx.strokeStyle = `rgba(255, 120, 80, ${0.35 + 0.65 * k})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r * (0.6 + 0.4 * k), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "rgba(255, 169, 77, 0.9)";
    ctx.beginPath(); ctx.arc(m.x, m.y, 5, 0, Math.PI * 2); ctx.fill();
  }
}
