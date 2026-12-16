// Effets visuels temporaires : anneaux de nova, éclairs en chaîne, explosions.
export function drawEffects(ctx, state) {
  for (const fx of state.effects) {
    const k = fx.ttl / fx.maxTtl; // 1 → 0 au fil du temps
    if (fx.type === "nova") {
      const grad = ctx.createRadialGradient(fx.x, fx.y, 0, fx.x, fx.y, fx.r);
      grad.addColorStop(0, `rgba(116, 192, 252, ${0.15 * k})`);
      grad.addColorStop(1, `rgba(116, 192, 252, ${0.9 * k})`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1.1 - 0.1 * k), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(165, 216, 255, ${0.9 * k})`;
      ctx.lineWidth = 3 * k + 1;
      ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1.1 - 0.1 * k), 0, Math.PI * 2); ctx.stroke();
    } else if (fx.type === "boom") {
      const grad = ctx.createRadialGradient(fx.x, fx.y, 0, fx.x, fx.y, fx.r * 1.2);
      grad.addColorStop(0, `rgba(255, 220, 120, ${0.8 * k})`);
      grad.addColorStop(0.5, `rgba(255, 146, 43, ${0.5 * k})`);
      grad.addColorStop(1, `rgba(255, 80, 20, ${0})`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1.2 - 0.2 * k), 0, Math.PI * 2); ctx.fill();
    } else if (fx.type === "bolt") {
      ctx.strokeStyle = `rgba(255, 236, 120, ${k})`;
      ctx.lineWidth = 3;
      ctx.shadowColor = "rgba(255, 236, 120, 0.8)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(fx.points[0].x, fx.points[0].y);
      for (const p of fx.points.slice(1)) ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
  }
}
