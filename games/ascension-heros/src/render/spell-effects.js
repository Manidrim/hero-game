const SPELL_EFFECT_TYPES = new Set(["nova", "bolt", "boom"]);

export function isSpellEffect(effect) {
  return SPELL_EFFECT_TYPES.has(effect.type);
}

function drawBolt(ctx, effect) {
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 5;
  ctx.beginPath();
  effect.points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
}

function drawCircle(ctx, effect) {
  ctx.translate(effect.x, effect.y);
  ctx.strokeStyle = effect.type === "nova" ? "#a5f3fc" : "#fb923c";
  ctx.fillStyle = effect.type === "nova" ? "#22d3ee33" : "#f9731633";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, effect.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawMeteorTarget(ctx, meteor) {
  ctx.save();
  ctx.translate(meteor.x, meteor.y);
  ctx.globalAlpha = 0.45 + 0.45 * (1 - meteor.timer / meteor.delay);
  ctx.strokeStyle = "#fb923c";
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(0, 0, meteor.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawSpellEffects(ctx, state) {
  for (const effect of state.effects) {
    if (!isSpellEffect(effect)) continue;
    ctx.save();
    ctx.globalAlpha = effect.ttl / effect.maxTtl;
    if (effect.type === "bolt") drawBolt(ctx, effect);
    else drawCircle(ctx, effect);
    ctx.restore();
  }
  for (const meteor of state.spellEffects) drawMeteorTarget(ctx, meteor);
}
