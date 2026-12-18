import { BOLT_VISUALS } from "../config/spells.js";

function tracePath(ctx, points) {
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
}

function drawParticles(ctx, effect) {
  const fade = effect.ttl / effect.maxTtl;
  const spread = BOLT_VISUALS.particleSpread * (1 - fade);
  const rise = BOLT_VISUALS.particleRise * (1 - fade);
  ctx.fillStyle = BOLT_VISUALS.particleColor;
  ctx.globalAlpha = fade;
  effect.points.slice(1).forEach((point, pointIndex) => {
    for (let index = 0; index < BOLT_VISUALS.particleCount; index += 1) {
      const angle = pointIndex + index * Math.PI * 2 / BOLT_VISUALS.particleCount;
      const x = point.x + Math.cos(angle) * spread;
      const y = point.y + Math.sin(angle) * spread - rise;
      ctx.beginPath();
      ctx.arc(x, y, BOLT_VISUALS.particleRadius * fade, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

export function drawBolt(ctx, effect) {
  ctx.strokeStyle = BOLT_VISUALS.color;
  ctx.lineWidth = BOLT_VISUALS.width;
  ctx.shadowColor = BOLT_VISUALS.color;
  ctx.shadowBlur = BOLT_VISUALS.glow;
  tracePath(ctx, effect.points);
  ctx.stroke();
  ctx.shadowBlur = 0;
  drawParticles(ctx, effect);
}
