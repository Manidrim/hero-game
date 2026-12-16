// Effets visuels temporaires : anneaux de nova, éclairs en chaîne, explosions.
export function drawEffects(ctx, state) {
  for (const fx of state.effects) {
    const k = fx.ttl / fx.maxTtl; // 1 → 0 au fil du temps
    if (fx.type === "nova") {
      ctx.strokeStyle = `rgba(116, 192, 252, ${0.9 * k})`;
      ctx.lineWidth = 4 * k + 1;
      ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1.1 - 0.1 * k), 0, Math.PI * 2); ctx.stroke();
    } else if (fx.type === "boom") {
      ctx.fillStyle = `rgba(255, 146, 43, ${0.5 * k})`;
      ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1.2 - 0.2 * k), 0, Math.PI * 2); ctx.fill();
    } else if (fx.type === "bolt") {
      ctx.strokeStyle = `rgba(255, 236, 120, ${k})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx.points[0].x, fx.points[0].y);
      for (const p of fx.points.slice(1)) ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
  }
}
