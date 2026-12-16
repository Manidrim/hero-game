// Trous noirs actifs et cercles de visée des météores en approche.
export function drawSingularities(ctx, state) {
  for (const s of state.singularities) {
    const k = s.ttl / s.duration;
    const r = s.r * (1.2 - 0.2 * k);
    // Dégradé radial pour le trou noir
    const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
    grad.addColorStop(0, "rgba(5, 0, 15, 0.95)");
    grad.addColorStop(0.7, "rgba(20, 10, 40, 0.85)");
    grad.addColorStop(1, "rgba(80, 40, 140, 0.3)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(177, 151, 252, ${0.6 + 0.4 * k})`;
    ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(177, 151, 252, 0.6)";
    ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.stroke();
  }
}

export function drawMeteors(ctx, state) {
  for (const m of state.meteors) {
    const k = 1 - m.timer / m.delay; // progression de la visée
    const r = m.r * (0.6 + 0.4 * k);
    // Cercle de visée avec dégradé
    const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r);
    grad.addColorStop(0, `rgba(255, 120, 80, ${0.1 + 0.3 * k})`);
    grad.addColorStop(1, `rgba(255, 120, 80, ${0.35 + 0.65 * k})`);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(255, 120, 80, ${0.35 + 0.65 * k})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, Math.PI * 2); ctx.stroke();
    // Point central brillant
    ctx.fillStyle = "rgba(255, 200, 120, 0.9)";
    ctx.shadowColor = "rgba(255, 169, 77, 0.9)";
    ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(m.x, m.y, 5, 0, Math.PI * 2); ctx.fill();
  }
}
