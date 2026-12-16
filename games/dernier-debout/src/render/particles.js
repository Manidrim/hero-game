// Rendu des particules : petits cercles avec fondu selon l'âge.
export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    const k = p.ttl / p.maxTtl;
    ctx.globalAlpha = k;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * k, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
